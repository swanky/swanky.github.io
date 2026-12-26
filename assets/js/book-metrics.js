/* 原文頁的四個閱讀事件：打開導讀、點開「看刻本」、讀到回末、往下一回。
 * 五部書與短篇共用。只在正式站送出，且只帶書名代號、版本與回數。
 */
(function () {
  'use strict';
  if (location.origin !== 'https://swanky.github.io' || typeof window.gtag !== 'function') return;
  var main = document.querySelector('[data-reading-main]');
  var body = document.getElementById('chapter-body');
  if (!main || !body) return;

  var sent = {};
  function report(name) {
    if (sent[name]) return;
    sent[name] = true;
    window.gtag('event', name, {
      book_id: main.dataset.readingBook,
      book_edition: main.dataset.readingEdition,
      book_chapter: main.dataset.readingChapter
    });
  }

  var guide = main.querySelector('details.bk-guide, details.jpm-guide');
  if (guide) guide.addEventListener('toggle', function () { if (guide.open) report('book_guide_open'); });

  // 最後一段停留兩秒才算讀到回末，快速捲過頁尾不算。
  var paragraphs = body.querySelectorAll('p[id^="p-"]');
  var last = paragraphs[paragraphs.length - 1];
  if (last && 'IntersectionObserver' in window) {
    var timer = 0;
    var observer = new IntersectionObserver(function (entries) {
      clearTimeout(timer);
      if (!entries[entries.length - 1].isIntersecting) return;
      timer = setTimeout(function () {
        if (document.visibilityState !== 'visible') return;
        report('book_chapter_end');
        observer.disconnect();
      }, 2000);
    });
    observer.observe(last);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.jpm-print')) report('book_print_open');
    var link = e.target.closest && e.target.closest('a[rel~="next"]');
    if (link && main.contains(link)) report('book_next_chapter');
  });
  // 與閱讀器的右方向鍵換回同條件，本檔要排在閱讀器之前載入。
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' || !body.dataset.next || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector('dialog[open]') || (e.target.matches && e.target.matches('input,select,textarea')) || e.target.isContentEditable) return;
    report('book_next_chapter');
  });
}());
