(() => {
  'use strict';
  const rowFor = n => Number.isInteger(n) && document.querySelector('#chapters li[data-chapter="' + n + '"]');
  function openLegacyBookmark() {
    const params = new URLSearchParams(location.search);
    const oldHash = location.hash.match(/^#ch(\d+)-p(\d+)$/i);
    const requested = Number(params.get('chapter')) || Number(oldHash?.[1]);
    const row = rowFor(requested);
    if (!row) return false;
    const target = new URL(row.querySelector('.open-chapter').href);
    const page = Number(oldHash?.[1]) === requested ? Number(oldHash[2]) : 1;
    params.delete('chapter');
    target.search = params;
    target.hash = 'ch' + requested + '-p' + (page >= 1 && page <= Number(row.dataset.pages) ? page : 1);
    location.replace(target);
    return true;
  }
  if (openLegacyBookmark()) return;
  window.addEventListener('hashchange', openLegacyBookmark);
  const resume = document.getElementById('continue-reading');
  function showBookmark() {
    resume.hidden = true;
    let mark;
    try {
      mark = JSON.parse(localStorage.getItem('swanky.comic.last-chapter')) ||
        JSON.parse(localStorage.getItem('swanky.jinpingmei.comic-reader.early-chapters.v1'));
    } catch { return; }
    const row = rowFor(mark?.n);
    if (!row || !Number.isInteger(mark.page) || mark.page < 1 || mark.page > Number(row.dataset.pages)) return;
    const target = new URL(row.querySelector('.open-chapter').href);
    if (Number.isInteger(mark.panel) && mark.panel > 1) target.searchParams.set('panel', mark.panel);
    target.hash = 'ch' + mark.n + '-p' + mark.page;
    resume.href = target.href;
    resume.textContent = '接著讀' + row.querySelector('.ordinal').textContent + ' · 第 ' + mark.page + ' 頁';
    resume.hidden = false;
  }
  showBookmark();
  window.addEventListener('pageshow', showBookmark);
  window.addEventListener('storage', showBookmark);
})();
