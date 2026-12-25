/* 教育訓練區每一頁都載入：
   1) 事件觀測。每一種互動元件在一次瀏覽裡只記第一次，看得出「這一頁的東西有沒有人玩」，又不會洗版。
      事件名就分得出種類（報表不必另外設定維度）：edu_quiz 作答、edu_practice 動手練習、edu_expand 展開、edu_filter 切換與篩選、
      edu_search 搜尋、edu_copy 複製、edu_progress 勾選與讀完、edu_next_click 相關主題、edu_band_view 看到企業培訓帶。
      參數只有 widget（哪一種元件）、zone、from_page；不記輸入的文字，也不記答案。
   2) 企業培訓帶的光、「複製這一段」。
   新增互動元件時，在 MAP 加一列；tests/edu-zone.test.mjs 會檢查每個元件都有人記。 */
(() => {
  const url = location.pathname, zone = (url.match(/^\/education\/([a-z-]+)/) || [])[1] || 'hub', seen = new Set();
  const send = (name, p) => { if (window.gtag) window.gtag('event', name, Object.assign({ zone, from_page: url }, p)); };
  const once = (name, widget) => { const k = name + widget; if (seen.has(k)) return; seen.add(k); send(name, { widget }); };
  /* [選擇器, 種類, 元件名]，由上往下找，先對到的算 */
  const MAP = [
    ['.al-copy', 'copy', 'share_link'], ['[data-ez-copy], [data-copy], #pc-copy, #pc-share, .pc-intro, .pc-primary, #copy-person', 'copy', 'template'],
    ['input[type=search], .aiw-quick, .aiw-find, .sei-find, .ae-gloss__search, #wk-q, #query, #pc-find', 'search', 'search_box'],
    ['.ae-quiz, .quz, .sei-quiz, .tl-quiz', 'quiz', 'quiz'],
    ['.ae-check, .have', 'progress', 'checklist'], ['.ae-done-btn', 'progress', 'mark_done'],
    ['[data-ae-sort]', 'practice', 'sort'], ['.ae-steps-controls', 'practice', 'steps'], ['.ae-desk', 'practice', 'context_desk'], ['.ae-sampler', 'practice', 'sampler'], ['.ae-draft', 'practice', 'prompt_draft'], ['.ae-flip, .ag-flipbar', 'practice', 'flip_card'], ['.ae-role, .ae-bigmap', 'practice', 'diagram'],
    ['[class^="rv-"], [class*=" rv-"]:not(.rv)', 'practice', 'photo_practice'], ['[class^="code-"], [class^="wr-"]', 'practice', 'handoff_practice'],
    ['[data-sew]', 'practice', 'play'], ['.sei-year', 'practice', 'birth_year'],
    ['.duo, .pan, .stk, .pick, .see, .ctl, .opts, .opt, .sgn, .tg', 'practice', 'topic_play'], ['.trs, .trr, .amd, .tor__c, .ev, .pf__c, .lt, .act, .cmb__t, .im__m, .ck', 'practice', 'lesson_play'],
    ['.al-choice, .al-demo, .al-actions, .als-controls, .als-presets, .als-time, .al-map, .al-scene > button', 'practice', 'agent_lab'], ['.ba-pick, .ba-box', 'practice', 'lightning_payment'],
    ['.sel-words, .gl, .wk-term', 'expand', 'word_card'], ['.tear', 'expand', 'situation'], ['.itm, .bd-more, .pn', 'expand', 'item'], ['.cpt__e, .dk, .sel-pro, .wk-deeper, .sel-think', 'expand', 'deeper'], ['.ae-reveal, .aiw-drill', 'expand', 'answer'], ['.ae-myths-tools', 'expand', 'myths'], ['.ae-toc', 'expand', 'toc'], ['.al-zoom', 'expand', 'zoom'], ['.sei-all', 'expand', 'more'],
    ['.ba-card', 'expand', 'person'], ['.accordion-button, .edu-details', 'expand', 'faq'],
    ['.seg, .wtab, .ae-dg, .sei-chips, .ae-gloss__filter, .ba-tabs, .ba-row', 'filter', 'switch_view'], ['.pc', 'filter', 'prompt_options'], ['.rl__b', 'filter', 'photo_rail'], ['.dl__g, .dl__r', 'practice', 'delivery_line'], ['.tf__t, .tf__h', 'expand', 'real_files'],
  ];
  const note = (el) => {
    const own = el.closest('[data-ez-widget]'), d = el.closest('summary') && el.closest('details'); if (d && d.open) return;       // 收合不算
    if (own) return once(`edu_${own.dataset.ezKind || 'expand'}`, own.dataset.ezWidget);
    const m = MAP.find(([s]) => el.closest(s)); if (m) once(`edu_${m[1]}`, m[2]); else if (d) once('edu_expand', 'more');
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('button, summary, [role=tab], [role=button], [data-ez-ga], .wk-term, .ae-flip'); if (!t) return;
    if (t.dataset.ezGa) { const p = { cta_position: t.dataset.ezPos }; if (t.dataset.ezService) p.service = t.dataset.ezService; if (t.dataset.ezGa === 'edu_next_click') p.link_url = t.getAttribute('href'); return send(t.dataset.ezGa, p); }
    if (t.closest('main')) note(t);
  }, true);
  ['change', 'input'].forEach((k) => document.addEventListener(k, (e) => { const t = e.target; if (t.closest && t.closest('main') && t.matches('input, select, textarea')) note(t); }, true));
  document.addEventListener('submit', (e) => { const f = e.target.closest('[data-ez-search]'); if (f) once('edu_search', f.dataset.ezSearch); }, true);

  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-ez-copy]'); if (!b) return; const src = document.getElementById(b.dataset.ezCopy); if (!src) return;
    const text = src.innerText.trim(), old = b.dataset.label || (b.dataset.label = b.textContent), done = (ok) => { b.textContent = ok ? '複製好了' : '請手動選取文字'; setTimeout(() => { b.textContent = old; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); else { const r = document.createRange(); r.selectNodeContents(src); const s = getSelection(); s.removeAllRanges(); s.addRange(r); done(document.execCommand('copy')); }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('is-in'); send('edu_band_view', { cta_position: `${e.target.dataset.ezBand}_band` }); }), { threshold: 0.45 });
    document.querySelectorAll('[data-ez-band]').forEach((b) => io.observe(b));
  }
})();
