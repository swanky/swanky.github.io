(() => {
  'use strict';
  const articles = [...document.querySelectorAll('main article')];
  const topics = document.querySelector('#topics');
  const bar = document.querySelector('.bar');
  let selected = articles[0];
  function choose() {
    const found = articles.find(a => '#' + a.id === location.hash);
    if (found) selected = found;
    for (const article of articles) article.hidden = article !== selected;
    for (const link of topics.querySelectorAll('a')) {
      if (link.hash === '#' + selected.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (found) {
      selected.focus({preventScroll:true});
      selected.scrollIntoView();
    } else if (location.hash === '#topics') topics.scrollIntoView();
  }
  for (const [id, name] of [['marks','highlight'],['large','large']]) {
    const button = document.getElementById(id);
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(document.body.classList.toggle(name)));
      selected.scrollIntoView();
    });
  }
  for (const article of articles) {
    const actions = article.querySelector('.actions');
    actions.hidden = false;
    const note = article.querySelector('textarea');
    const status = actions.querySelector('[role=status]');
    const url = new URL('#'+article.id, location.href).href;
    const citations = [...article.querySelectorAll('blockquote')].map(q =>
      q.querySelector('a').textContent.replace(' ↗','')+'　'+q.querySelector('p').textContent+'\n'+q.querySelector('a').href);
    actions.addEventListener('click', async event => {
      const what = event.target.dataset.copy;
      if (!what) return;
      const text = what === 'link' ? url : [
        '《金瓶梅》一格兩讀 · '+article.querySelector('h2').textContent, url,
        '我的筆記',note.value,'原文摘句（站內段號，據維基文庫整理本）', ...citations
      ].join('\n');
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = what === 'link' ? '已複製本篇連結' : '已複製筆記與出處';
      } catch {
        const fallback = document.createElement('textarea');
        fallback.readOnly = true;
        fallback.value = text;
        fallback.setAttribute('aria-label','手動複製內容');
        status.append('請手動複製下方文字。',fallback);
        fallback.select();
      }
    });
    note.addEventListener('input', () => {status.textContent='';});
  }
  bar.hidden = false;
  window.addEventListener('hashchange', choose);
  choose();
})();
