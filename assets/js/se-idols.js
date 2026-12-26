/* 技術偶像圖鑑（/education/software-engineering/idols/）：
   1) 選一種「想學什麼」，適合的星星亮起來，列出先讀哪三位。
   2) 滑過或用鍵盤停在一顆星，旁邊跳出那個人的一句話；文字直接拿名錄裡的，不另外寫一份。
   3) 點星星、點名字、帶著 # 進來，都會打開名錄裡的那一位；名錄的搜尋在 se-library.js。
   沒有 JS 時，每條路線全部列出、名錄照樣可以點開（is-js 由頁面裡的一行腳本先加上，畫面才不會跳）。 */
(() => {
  const M = document.querySelector('.idm'); if (!M) return;
  const all = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = M.querySelector('.idm__m'), stars = all('.idm__s', M), chips = all('.sei-chips button', M), say = M.querySelector('[data-say]');

  /* 捲到才把星座連起來；「看、做、比」三張小圖也是捲到才動 */
  if (!calm && 'IntersectionObserver' in window) {
    const W = document.querySelector('.idw'); [M, W].forEach((x) => x.classList.add('is-wait'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-on'); io.unobserve(e.target); } }), { threshold: 0.2 });
    [...all('.idm__g', M), ...all('.idw__s li', W)].forEach((g) => io.observe(g));
  }

  const hint = say.textContent;
  chips.forEach((b) => b.addEventListener('click', () => {
    const r = b.dataset.r; chips.forEach((x) => x.setAttribute('aria-pressed', x === b));
    let n = 0; stars.forEach((s) => { const hit = !!r && s.dataset.f.split(' ').includes(r); s.classList.toggle('is-hit', hit); n += hit; });
    M.classList.toggle('is-pick', !!r); all('[data-go]', M).forEach((g) => g.classList.toggle('is-on', g.dataset.go === r));
    say.textContent = r ? `亮起來的有 ${n} 位，先讀這三位：` : hint;
  }));

  /* 星星旁邊的小卡 */
  const tip = box.querySelector('.idm__tip'), [tb, tr, tl] = tip.children;
  const show = (s) => {
    const d = document.getElementById(s.hash.slice(1)); if (!d) return;
    const t = (c) => d.querySelector(c).textContent; tb.textContent = t('.idp__n'); tr.textContent = t('.idp__r'); tl.textContent = t('.idp__l');
    tip.hidden = false; const a = s.getBoundingClientRect(), b = box.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    const x = a.left + a.width / 2 - b.left, top = a.top - b.top - h - 14, name = s.classList.contains('is-t') ? 24 : 0;
    tip.style.left = `${Math.min(Math.max(0, x - w / 2), b.width - w)}px`;
    tip.style.top = `${a.top - h - 30 > 80 ? top - name : a.bottom - b.top + 14 + (s.classList.contains('is-b') ? 24 : 0)}px`;
  };
  const hide = () => { tip.hidden = true; };
  if (matchMedia('(hover: hover)').matches) stars.forEach((s) => { s.addEventListener('pointerenter', () => show(s)); s.addEventListener('pointerleave', hide); });
  stars.forEach((s) => { s.addEventListener('focus', () => { if (s.matches(':focus-visible')) show(s); }); s.addEventListener('blur', hide); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });

  /* 打開名錄裡的那一位；正好被搜尋藏起來的，先清掉搜尋的字 */
  const find = document.querySelector('.idl input[type="search"]');
  const open = (id) => {
    all('.idp.is-hit').forEach((x) => x.classList.remove('is-hit'));
    const d = id && document.getElementById(id); if (!d) return;
    if (d.closest('[hidden]')) { find.value = ''; find.dispatchEvent(new Event('input')); }
    if (d.matches('.idp')) { d.open = true; d.classList.add('is-hit'); }
  };
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('main a[href^="#"]'); if (a) { hide(); open(a.hash.slice(1)); } });
  addEventListener('hashchange', () => open(location.hash.slice(1))); open(location.hash.slice(1));

  /* 按鈕上的字看實際開了幾位，一位一位收起來也對得上 */
  const b = document.querySelector('.idl__all'), rows = all('.idp'), full = () => rows.every((d) => d.open);
  b.addEventListener('click', () => { const on = !full(); rows.forEach((d) => { d.open = on; }); });
  rows.forEach((d) => d.addEventListener('toggle', () => { b.textContent = full() ? '全部收起來' : '全部展開'; }));
})();
