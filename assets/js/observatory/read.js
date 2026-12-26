// read.js — 讀盤段（.hm）：一張圖停在旁邊，讀到哪裡就亮哪裡。順序是滑鼠指著的 → 點過的 → 目前讀到的段落。
// 圖上每個零件用 data-k 寫它屬於哪些名詞（空白分隔）；目前的名詞沒有對應零件時，整張圖都亮著。
// draw(state, small) 回圖的 HTML；say(key, state, small) 圖下的一句話；answer(key, state) 名詞後面「這張盤：」的答案。
export function mountRead(root, { draw, say, answer, lead = '這張盤：' }) {
  const box = root.querySelector('[data-map]'); const cap = root.querySelector('[data-map-say]'); const small = window.matchMedia('(max-width: 991px)');
  const blocks = [...root.querySelectorAll('[data-lit]:not(button)')];
  const rows = [...root.querySelectorAll('button[data-lit]')].map((b) => ({ b, key: b.dataset.lit, row: b.closest('div') }));
  let state = null; let dirty = true; let near = false; let step = blocks[0]?.dataset.lit || 'all'; let pin = null; let hover = null;

  const paint = () => {
    if (!state || !near) { dirty = true; return; }
    const key = hover || pin || step;
    if (dirty) { box.innerHTML = draw(state, small.matches); dirty = false; void box.offsetWidth; }
    const on = box.querySelectorAll(`[data-k~="${key}"]`);
    box.querySelectorAll('.on').forEach((el) => el.classList.remove('on')); on.forEach((el) => el.classList.add('on'));
    root.classList.toggle('is-lit', on.length > 0); if (!cap.contains(document.activeElement)) cap.innerHTML = say(key, state, small.matches);
    for (const r of rows) { r.b.setAttribute('aria-pressed', String(r.key === pin)); r.row.classList.toggle('is-on', r.key === key); }
  };

  // 鍵盤焦點還在說明裡的連結上就先不重寫，不然連結會連同焦點一起不見；離開後再補寫
  cap.addEventListener('focusout', () => setTimeout(paint));

  for (const r of rows) {
    r.b.addEventListener('click', () => { pin = pin === r.key ? null : r.key; paint(); });
    // 捲動時頁面從滑鼠底下滑過不算指著，真的移動滑鼠才算
    r.row.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && hover !== r.key) { hover = r.key; paint(); } });
    r.row.addEventListener('pointerleave', () => { if (hover === r.key) { hover = null; paint(); } });
  }

  let ticking = false;
  const follow = () => {
    ticking = false; if (!near) return;
    const line = window.innerHeight * (small.matches ? 0.7 : 0.5); let now = blocks[0];
    for (const b of blocks) if (b.getBoundingClientRect().top <= line) now = b;
    if (now.dataset.lit !== step) { step = now.dataset.lit; pin = null; hover = null; paint(); }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(follow); } }, { passive: true });
  new IntersectionObserver((es) => { near = es[0].isIntersecting; if (near) { follow(); paint(); } }, { rootMargin: '300px' }).observe(root);
  small.addEventListener('change', () => { dirty = true; paint(); });

  return (next) => {
    state = next; dirty = true;
    root.querySelectorAll('[data-ans]').forEach((el) => { const a = answer(el.dataset.ans, state); el.hidden = !a; el.innerHTML = a ? `<span>${lead}</span>${a}` : ''; });
    paint();
  };
}
