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
  // 在段落裡找出這一句，標起來並捲到看得見的位置。同一段出現幾次就標幾次，捲到第一次。
  function markQuote(p, quote) {
    if (!quote || !p || !reader.contains(p) || !p.matches('p[id^="p-"]')) return;
    const text = p.textContent;
    const nodes = [];
    const ranges = [];
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    for (let offset = 0; walker.nextNode(); offset += walker.currentNode.length) nodes.unshift([walker.currentNode, offset]);
    const locate = at => nodes.find(([, offset]) => offset <= at);
    for (let start = text.indexOf(quote); start >= 0; start = text.indexOf(quote, start + quote.length)) {
      const end = start + quote.length;
      const [first, a] = locate(start);
      const [last, b] = locate(end - 1);
      const range = new Range();
      range.setStart(first, start - a);
      range.setEnd(last, end - b);
      ranges.push(range);
    }
    if (!ranges.length) return;
    if (window.CSS?.highlights && window.Highlight) CSS.highlights.set('bk-quote', new Highlight(...ranges));
    requestAnimationFrame(() => {
      window.scrollBy({ top: ranges[0].getBoundingClientRect().top - Math.max(132, window.innerHeight * .3), behavior: 'instant' });
    });
  }
  // 提示和難詞的連結只到段落開頭，長段落要再往下找到那一句。
  document.addEventListener('click', e => {
    const a = e.target.closest('.reading-entry a[data-quote], .bk-words a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    setTimeout(() => markQuote(document.getElementById(a.hash.slice(1)), a.dataset.quote || a.textContent));
  });
  const quote = new URLSearchParams(location.search).get('quote');
  if (!quote || quote.length > 160) return;
  window.addEventListener('load', () => markQuote(document.getElementById(location.hash.slice(1)), quote));
})();
