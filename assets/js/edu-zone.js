/* 教育訓練區每一頁都載入：
   1) 事件觀測。每一種互動元件在一次瀏覽裡只記第一次，看得出「這一頁的東西有沒有人玩」，又不會洗版。
      事件名就分得出種類（報表不必另外設定維度）：edu_quiz 作答、edu_practice 動手練習、edu_expand 展開、edu_filter 切換與篩選、
      edu_search 搜尋、edu_copy 複製、edu_progress 勾選與讀完、edu_next_click 相關主題、edu_band_view 看到企業培訓帶。
      參數只有 widget（哪一種元件）、zone、from_page；不記輸入的文字，也不記答案。
   2) 企業培訓帶的光、「複製這一段」。
   3) 標題換行：一行放不下的長句，只在詞和詞中間斷。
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
    ['.duo, .pan, .stk, .pick, .see, .ctl, .opts, .opt, .sgn, .tg', 'practice', 'topic_play'], ['.trs, .trr, .amd, .tor__c, .ev, .pf__c, .lt, .lk, .act, .sm, .cmb__t, .im__m, .ck', 'practice', 'lesson_play'], ['.gss', 'practice', 'lesson_guess'],
    ['.lic-3, .lic-ask, .lic-try, .lic-own__f, .lic-dk', 'practice', 'photo_license'],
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

  /* 標題照標點換行；一段比一行還長時，瀏覽器會隨便切，切出「授／權」或把逗號丟到行首。
     這裡只處理真的被切開的那一段，在詞和詞中間補可以斷的位置；「第 1 題」「30 分鐘」的數字和單位也黏在一起。
     內文不動，看得到的字也沒有變。要自己指定斷點，用 _includes/education/kt.html。 */
  const dict = window.Intl && Intl.Segmenter ? new Intl.Segmenter('zh-TW', { granularity: 'word' }) : null;
  const TERM = /(加密貨幣|區塊鏈|智能合約|量子電腦|預測市場|現實世界資產|提示詞|知識庫|程式碼|報名頁|工程師|助理教授|史旺[姬基])/;   // 字典不認得的站上用詞
  const BACK = /^[的了嗎呢吧著過們地得裡上下中外前後人頁詞幣鏈卡機員者店表圖檔單號率額型式性化度量數法力板網端版碼庫師生\p{P}]/u;
  const phrases = (text) => {   // 單獨一個字不自己站：「頁」「前」跟前面，「不」「在」跟後面，數字跟量詞（一美元）
    const w = []; let glue = false;
    for (const g of text.split(TERM).flatMap((s, i) => (i % 2 ? [s] : [...dict.segment(s)].map((x) => x.segment)))) {
      const one = g.length === 1, back = BACK.test(g), tied = g === '\u00a0' || (w.length && w[w.length - 1].endsWith('\u00a0'));   // 不斷行的空格兩邊不拆
      if (w.length && (glue || tied || (one && back) || /^\p{P}/u.test(g))) w[w.length - 1] += g; else w.push(g);
      glue = one && !back && (w[w.length - 1].length === 1 || /[一二兩三四五六七八九十幾每各先]/.test(g));
    }
    if (w.length > 1 && w[w.length - 1].replace(/\p{P}/gu, '').length < 2) w.push(w.splice(-2).join(''));
    return w;
  };
  const tidy = () => {
    const cut = [];
    document.querySelectorAll('main :is(h1, h2, h3, b, strong, em, .kt, .hh__l, .ls__p, .ez-band__h)').forEach((el) => {
      const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.data.trim().length > 4); if (!own.length || getComputedStyle(el).wordBreak !== 'keep-all') return;
      own.forEach((n) => {
        const s = n.data.replace(/第 (?=\d)/g, '第\u00a0').replace(/(\d) (?=[年月日時分秒週天小堂幕件個頁場屆題種步條課人次本章站區張倍元萬億道套項層段集篇則行字級顆位歲成])/g, '$1\u00a0'); if (s !== n.data) n.data = s;
        for (const m of s.matchAll(/[\p{L}\p{N}\u00a0]{5,}[\p{Pe}\p{Pf}\p{Po}]*/gu)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const q = r.getClientRects(); if (q.length > 1 && q[q.length - 1].top - q[0].top > 4) cut.push([n, m.index, m[0]]); }
      });
    });
    cut.reverse().forEach(([n, at, text]) => {
      // 前面還有字（例如「安全：」）就讓這一段自己另起一塊，本來也是排到下一行
      const w = phrases(text), lead = n.data.slice(0, at).trim(), from = at ? n.splitText(at) : n; let end = text.length;
      for (let i = w.length - 1; i > 0; i--) { end -= w[i].length; from.splitText(end).before(document.createElement('wbr')); }
      if (lead) { const box = document.createElement('span'); box.className = 'kt kt--b'; from.before(box); while (box.nextSibling && (box.nextSibling.nodeType === 3 || box.nextSibling.nodeName === 'WBR')) box.append(box.nextSibling); }
    });
  };
  /* Safari 遇到 word-break: keep-all 只在空格換行，整句標題會衝出畫面右邊。先量一次，真的不換行才在標點後面補斷點。
     斷點用看不見的零寬空格，也不要寫進 HTML：Firefox 讀到 <wbr> 會改斷在不自然的地方，在彈性排版裡還會被當成獨立的一格（2026-12-29 三種瀏覽器比過）。 */
  const probe = document.createElement('p'); probe.textContent = '一，二'; probe.style.cssText = 'position:absolute;visibility:hidden;width:1px;margin:0;padding:0;border:0;font-size:10px;line-height:20px;word-break:keep-all';
  document.body.append(probe); const stuck = probe.offsetHeight < 30; probe.remove();
  if (stuck) document.querySelectorAll('.ez-band__h, .pl__q label span, .one :is(b, small), .st__a a, .tx a, .lx-h__f b').forEach((el) => el.childNodes.forEach((n) => {
    if (n.nodeType === 3) n.data = n.data.replace(/([，、。；：？！）」』》】])(?![，、。；：？！）」』》】\s]|$)/g, '$1\u200b').replace(/([^\s（「『《【\u200b])(?=[（「『《【])/g, '$1\u200b');
  }));
  if (dict) { tidy(); if (document.fonts) document.fonts.ready.then(tidy); }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('is-in'); send('edu_band_view', { cta_position: `${e.target.dataset.ezBand}_band` }); }), { threshold: 0.45 });
    document.querySelectorAll('[data-ez-band]').forEach((b) => io.observe(b));
  }
})();
