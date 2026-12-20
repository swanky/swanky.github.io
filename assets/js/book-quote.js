// 同一回的兩種底本可以共用段號。只在目前頁面的指定段落找逐字相符的引文。
(() => {
  const reader = document.getElementById('chapter-body');
  if (!reader) return;
  const hint = document.querySelector('.reader-location');
  const bar = document.querySelector('.bk-topbar, .jpm-topbar');
  function showLocation(description) {
    if (!hint || !bar) return;
    (bar.querySelector('#return-to-frame') || bar).append(hint);
    hint.hidden = false;
    hint.append('・' + description);
  }
  // 兩種閱讀器都要等到真的回到舊位置，才能顯示續讀提示。
  reader.addEventListener('book-resumed', () => showLocation('上次讀到這附近'), { once: true });
  // 查引文、搜尋結果或書摘時，瀏覽器會自動捲到原段。讀者自己往下讀才換掉續讀位置。
  const target = document.getElementById(location.hash.slice(1));
  if (target && reader.contains(target) && target.matches('p[id^="p-"]')) {
    reader.dataset.peek = '';
    showLocation('第 ' + Number(target.id.slice(-4)) + ' 段');
  }
  if (reader.hasAttribute('data-peek') || location.hash === '#continue') {
    const control = new AbortController();
    function reading() {
      delete reader.dataset.peek;
      hint?.remove();
      control.abort();
    }
    const options = { passive: true, signal: control.signal };
    window.addEventListener('wheel', reading, options);
    window.addEventListener('touchmove', reading, options);
    window.addEventListener('hashchange', reading, options);
    window.addEventListener('pointerdown', e => {
      hint?.remove();
      if (e.clientX >= document.documentElement.clientWidth) reading();
    }, options);
    window.addEventListener('keydown', e => {
      if (!e.defaultPrevented && !e.target.closest('input,select,button,textarea,[contenteditable]') &&
          ['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)) reading();
    }, options);
  }
  const quote = new URLSearchParams(location.search).get('quote');
  if (!quote || quote.length > 160) return;
  window.addEventListener('load', () => {
    const p = document.getElementById(location.hash.slice(1));
    if (!p || !reader.contains(p) || !p.matches('p[id^="p-"]')) return;
    const start = p.textContent.indexOf(quote);
    if (start < 0) return;
    const end = start + quote.length;
    const range = new Range();
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let offset = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const next = offset + node.length;
      if (offset <= start && start < next) range.setStart(node, start - offset);
      if (offset < end && end <= next) {
        range.setEnd(node, end - offset);
        if (window.CSS?.highlights && window.Highlight) {
          CSS.highlights.set('bk-quote', new Highlight(range));
        }
        requestAnimationFrame(() => {
          window.scrollBy({ top: range.getBoundingClientRect().top - Math.max(132, window.innerHeight * .3), behavior: 'instant' });
        });
        break;
      }
      offset = next;
    }
  });
})();
