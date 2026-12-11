(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const reader = byId('reader');
  const imageRoot = reader.dataset.imageBase.replace(/\/?$/, '/');
  const sourceRoot = reader.dataset.sourceBase.replace(/\/?$/, '/');
  const data = window.comicChapters;
  const chapterNumbers = [1, 2, 3].filter(n => Array.isArray(data[n]?.pages) && data[n].pages.length);
  if (chapterNumbers.length !== 3)
    byId('error').hidden = false;
  else
    init();
  function init() {
    const pages = [], sections = [];
    const numberText = ['', '一', '二', '三'];
    const chapterName = n => '第' + numberText[n] + '回';
    const chapterTitle = n => chapterName(n) + '　' + String(data[n].title || '').replace(/^第[一二三123]回[\s　．・、，：:]*/, '');
    for (const n of chapterNumbers) {
      const chapter = data[n];
      byId('chapter').add(new Option(chapterTitle(n), String(n)));
      chapter.pages.forEach((entry, p) => pages.push({ n, page: p + 1, entry }));
    }
    const key = 'swanky.jinpingmei.comic-reader.early-chapters.v1';
    let memory = {};
    try {
      memory = JSON.parse(localStorage.getItem(key) || '{}') || {};
    }
    catch { }

    function lookup(n, p) { return pages.findIndex(item => item.n === Number(n) && item.page === Number(p)); }

    function fragment() {
      const match = location.hash.match(/^#ch([123])-p(\d+)$/i);
      return match ? lookup(match[1], match[2]) : -1;
    }
    const direct = fragment(), saved = lookup(memory.n, memory.page);
    let at = direct >= 0 ? direct : Math.max(0, saved);
    let paged = typeof memory.paged === 'boolean' ? memory.paged : !matchMedia('(max-width: 700px)').matches;
    let large = memory.large === true;
    let previousChapter = null, scrollJob = 0, quiet = false;
    const text = (tag, cls, content) => {
      const node = document.createElement(tag);
      if (cls)
        node.className = cls;
      if (content)
        node.textContent = content;
      return node;
    };

    function record() {
      const { n, page } = pages[at];
      try {
        localStorage.setItem(key, JSON.stringify({ n, page, paged, large }));
      }
      catch { }
      if (/^#ch[123]-p\d+$/i.test(location.hash)) {
        const hash = '#ch' + n + '-p' + page;
        if (hash !== location.hash)
          try {
            history.replaceState(null, '', hash);
          }
          catch { }
      }
    }

    function sourceLink(item) {
      const a = text('a', '', '讀對應原文 ↗');
      a.href = sourceRoot + String(item.n).padStart(3, '0') + '/#' + item.entry.source;
      a.target = '_blank';
      a.rel = 'noopener';
      return a;
    }

    function caption(value) {
      const out = text('figcaption', 'script');
      for (const line of value.split(/\n+/).map(s => s.trim()).filter(Boolean)) {
        const voice = line.match(/^([^：:「『]{1,8})[：:]\s*[「『](.+)[」』]$/);
        if (voice) {
          const row = text('p', 'speech');
          row.append(text('span', 'speaker', voice[1]), text('span', 'bubble', voice[2]));
          out.append(row);
        }
        else if (/^篤[。！!]?$/u.test(line))
          out.append(text('span', 'sound', line));
        else
          out.append(text('p', 'narration', line));
      }
      return out;
    }

    function renderSection(item, index) {
      const page = text('section', 'sheet'), folio = text('div', 'folio');
      const key = 'ch' + item.n + '-p' + item.page;
      page.id = key;
      page.dataset.count = item.entry.panels.length;
      page.setAttribute('aria-label', chapterName(item.n) + '第' + item.page + '頁');
      const folioText = chapterName(item.n) + '　' + item.page + '／' + data[item.n].pages.length + ' 頁';
      const menu = text('button', 'to-menu', folioText + '　章目 ↑');
      menu.type = 'button';
      menu.setAttribute('aria-label', folioText + '，回章目切換頁面');
      menu.addEventListener('click', () => { at = index; syncControls(); record(); jumpToContents(); });
      folio.append(menu, sourceLink(item));
      page.append(folio);
      const script = text('details', 'page-transcript'), list = text('ol');
      script.append(text('summary', '', '展開本頁文字稿'));
      item.entry.panels.forEach((panel, j) => {
        const frame = text('figure', 'frame'), a = text('a', 'image'), img = document.createElement('img');
        const fullImage = imageRoot + panel.image;
        const smallImage = fullImage.replace(/\.webp$/i, '-small.webp');
        a.href = fullImage;
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('aria-label', '放大本頁第' + (j + 1) + '格：' + panel.alt);
        img.alt = panel.alt || '';
        img.decoding = 'async';
        if (index !== at)
          img.loading = 'lazy';
        if (panel.width > 0 && panel.height > 0) {
          img.width = panel.width;
          img.height = panel.height;
          frame.style.setProperty('--panel-width', panel.width + 'px');
          frame.style.setProperty('--ratio', panel.width + '/' + panel.height);
        }
        img.srcset = smallImage + ' 1x, ' + fullImage + ' 2x';
        img.src = smallImage;
        a.append(img);
        frame.append(a);
        const line = String(panel.text || '').trim();
        if (line)
          frame.append(caption(line));
        page.append(frame);
        list.append(text('li', '', line || '（無字格）' + (panel.alt || '')));
      });
      script.append(list);
      page.append(script);
      return page;
    }
    pages.forEach((item, i) => {
      if (item.page === 1) {
        const heading = text('h2', 'chapterbreak', chapterTitle(item.n));
        heading.dataset.chapter = String(item.n);
        byId('comic').append(heading);
      }
      const section = renderSection(item, i);
      sections.push(section);
      byId('comic').append(section);
    });

    function syncControls() {
      const { n, page } = pages[at];
      if (previousChapter !== n) {
        byId('chapter').value = String(n);
        byId('page').replaceChildren();
        data[n].pages.forEach((_, i) => byId('page').add(new Option('第 ' + (i + 1) + ' 頁', String(i + 1))));
        previousChapter = n;
      }
      byId('page').value = String(page);
      const next = pages[at + 1], prev = pages[at - 1];
      document.querySelectorAll('.position').forEach(node => { node.textContent = chapterName(n) + ' · ' + page + '／' + data[n].pages.length; });
      document.querySelectorAll('[data-prev]').forEach(node => {
        node.disabled = !prev;
        node.textContent = prev && prev.n !== n ? '回上一回' : '上一頁';
      });
      document.querySelectorAll('[data-next]').forEach(node => {
        node.disabled = !next;
        node.textContent = next && next.n !== n ? '讀下一回' : '下一頁';
      });
      byId('end').hidden = paged && !!next;
    }

    function display() {
      byId('comic').classList.toggle('paged', paged);
      byId('comic').classList.toggle('large', large);
      byId('large').setAttribute('aria-pressed', String(large));
      byId('scroll-mode').setAttribute('aria-pressed', String(!paged));
      byId('page-mode').setAttribute('aria-pressed', String(paged));
      sections.forEach((s, i) => { s.hidden = paged && i !== at; });
      document.querySelectorAll('.chapterbreak').forEach(h => { h.hidden = paged && Number(h.dataset.chapter) !== pages[at].n; });
      document.querySelectorAll('[data-pager]').forEach(node => { node.hidden = !paged; });
      syncControls();
    }

    function scrollToCurrent() {
      quiet = true;
      if (scrollJob) {
        cancelAnimationFrame(scrollJob);
        scrollJob = 0;
      }
      // Inline scroll behavior keeps the saved bookmark fixed while a long chapter is being positioned.
      const anchor = paged ? byId('controls') : sections[at];
      anchor.scrollIntoView({ block: 'start', behavior: 'instant' });
      requestAnimationFrame(() => { quiet = false; });
    }

    function go(target, align) {
      if (target < 0 || target >= pages.length)
        return;
      byId('backread').hidden = true;
      at = target;
      display();
      record();
      if (align)
        scrollToCurrent();
      byId('status').textContent = sections[at].getAttribute('aria-label');
    }
    byId('chapter').onchange = () => go(lookup(byId('chapter').value, 1), true);
    byId('page').onchange = () => go(lookup(pages[at].n, byId('page').value), true);
    byId('scroll-mode').onclick = () => { if (paged) {
      paged = false;
      go(at, true);
    } };
    byId('page-mode').onclick = () => { if (!paged) {
      paged = true;
      go(at, true);
    } };
    byId('large').onclick = () => { large = !large; display(); record(); };
    document.querySelectorAll('[data-prev],[data-next]').forEach(button => {
      button.onclick = () => {
        go(at + (button.hasAttribute('data-prev') ? -1 : 1), true);
        if (button.closest('#bottom'))
          byId('page').focus({ preventScroll: true });
      };
    });

    function jumpToContents() {
      quiet = true;
      if (scrollJob) {
        cancelAnimationFrame(scrollJob);
        scrollJob = 0;
      }
      byId('chapter').focus({ preventScroll: true });
      byId('backread').hidden = false;
      byId('tools').scrollIntoView({ block: 'start', behavior: 'instant' });
      requestAnimationFrame(() => { quiet = false; });
    }
    byId('returntop').onclick = jumpToContents;
    byId('backread').onclick = () => {
      byId('backread').hidden = true;
      if (paged)
        sections[at].scrollIntoView({ block: 'start', behavior: 'instant' });
      else
        scrollToCurrent();
      sections[at].querySelector('.to-menu').focus({ preventScroll: true });
    };
    window.addEventListener('scroll', () => {
      if (paged || quiet || scrollJob)
        return;
      scrollJob = requestAnimationFrame(() => {
        scrollJob = 0;
        if (paged || quiet)
          return;
        const mark = Math.min(innerHeight * .35, 240);
        let lo = 0, hi = sections.length - 1;
        while (lo < hi) {
          const mid = Math.ceil((lo + hi) / 2);
          if (sections[mid].getBoundingClientRect().top <= mark)
            lo = mid;
          else
            hi = mid - 1;
        }
        if (lo !== at) {
          at = lo;
          syncControls();
          record();
        }
      });
    }, { passive: true });
    window.addEventListener('hashchange', () => { const i = fragment(); if (i >= 0)
      go(i, true); });
    document.addEventListener('keydown', e => {
      if (!paged || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest('select,input,textarea,summary'))
        return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        go(at + (e.key === 'ArrowLeft' ? -1 : 1), true);
      }
    });
    byId('tools').hidden = false;
    byId('returntop').hidden = false;
    display();
    if (saved > 0 && direct < 0)
      byId('resume').textContent = '接續上次閱讀';
    if (at > 0)
      requestAnimationFrame(scrollToCurrent);
  }
})();
