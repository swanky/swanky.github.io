// The optional third column contains public search aliases. Queries stay in the browser.
const normalize = text => text.normalize('NFKC').toLowerCase().replace(/臺/g, '台').trim().replace(/[?。]+$/, '').trim();
const compact = text => normalize(text).replace(/\s+/g, '');

export function preparePages(rows, labels = new Map()) {
  return rows.map(([path, title, aliases]) => {
    const chapter = path.match(/\/(?:comic|text)\/(?:[^/]+\/)?(\d{3})\/$/);
    const name = labels.get(path) || '';
    const variants = Array.isArray(aliases) ? aliases.filter(s => typeof s === 'string') : [];
    const exact = [title, ...variants].map(compact);
    const terms = [title, name, path, ...variants, ...exact];
    if (chapter) {
      terms.push(path.includes('/comic/') ? '漫畫' : '原文');
      if (Number(chapter[1])) terms.push(`第${Number(chapter[1])}回`);
    }
    return {path, title, name, exact, search: normalize(terms.join(' '))};
  });
}

export function findPages(pages, query) {
  const phrase = normalize(query);
  if (!phrase) return [];
  const words = phrase.split(/\s+/);
  const key = compact(phrase);
  const score = row => {
    const title = normalize(row.title);
    if (row.path === phrase || title === phrase || normalize(row.name) === phrase) return 0;
    // Prefer a term's own entry over another question that lists it as an alias.
    if (compact(title.split(/[|(]/, 1)[0]) === key) return 0.25;
    if (row.exact.includes(key)) return 0.5;
    if (row.name && normalize(row.name).includes(phrase)) return 1;
    if (title.startsWith(phrase)) return 2;
    return row.name ? 3 : 4;
  };
  const match = parts => pages.filter(row => parts.every(word => row.search.includes(word)));
  let matches = match(words);
  // 先找完整用語，找不到時再拆開「漫畫第64回」、「AI顧問」等連寫關鍵字。
  if (!matches.length) {
    const parts = words.flatMap(word => word.split(/(漫畫|原文|第\d+回|[a-z][a-z0-9]*)/)).filter(Boolean);
    if (parts.length > words.length) matches = match(parts);
  }
  return matches.sort((a, b) => score(a) - score(b) || a.path.length - b.path.length || a.path.localeCompare(b.path));
}

function setup(finder) {
  const overview = finder.closest('#site-overview');
  const grid = overview.querySelector('.site-overview__grid');
  const field = finder.querySelector('input');
  const feedback = finder.querySelector('[role=status]');
  const results = finder.querySelector('ul');
  const more = finder.querySelector('#more-matches');
  const clear = finder.querySelector('#clear-keywords');
  const names = new Map();
  for (const a of overview.querySelectorAll('a[href]')) {
    if (a.origin !== location.origin) continue;
    const name = a.textContent.trim();
    if (name !== '總覽') names.set(a.pathname, name);
  }
  let pages, pending, matches = [];
  results.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link?.hash || link.pathname !== location.pathname || link.search !== location.search ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    overview.querySelector('.site-overview__close')?.click();
  });

  async function loadPages() {
    const response = await fetch(finder.dataset.index);
    if (!response.ok) throw new Error('Index unavailable');
    const rows = await response.json();
    return preparePages(rows.filter(([path, name]) => typeof name === 'string' &&
      typeof path === 'string' && path.startsWith('/') && new URL(path, location.href).origin === location.origin), names);
  }

  function append() {
    const start = results.childElementCount;
    for (const row of matches.slice(start, start + 10)) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = row.path;
      link.textContent = row.title;
      if (row.name && !row.title.includes(row.name)) link.prepend(row.name + ' · ');
      item.append(link);
      results.append(item);
    }
    more.hidden = results.childElementCount >= matches.length;
    if (start) results.children[start]?.firstElementChild.focus();
  }

  function update() {
    const query = field.value.trim();
    clear.hidden = !field.value;
    more.hidden = results.hidden = true;
    grid.hidden = false;
    results.replaceChildren();
    feedback.textContent = '';
    if (!query) return;
    if (!pages) {
      feedback.textContent = '正在載入頁面清單…';
      pending ??= loadPages().then(data => {
        pages = data;
        update();
      }).catch(() => {
        pending = null;
        if (field.value.trim()) feedback.textContent = '暫時無法搜尋，請從下方分類瀏覽，或重新輸入再試。';
      });
      return;
    }
    matches = findPages(pages, query);
    if (!matches.length) {
      feedback.textContent = '找不到符合的頁面。換個關鍵字，或從下方分類瀏覽。';
      return;
    }
    feedback.textContent = `找到 ${matches.length} 筆結果`;
    grid.hidden = true;
    results.hidden = false;
    append();
  }
  field.addEventListener('input', update);
  field.addEventListener('keydown', event => {
    if (!event.isComposing && event.key === 'Enter' && results.firstElementChild) {
      event.preventDefault();
      results.querySelector('a').focus();
    }
  });
  clear.addEventListener('click', () => {
    field.value = '';
    update();
    field.focus();
  });
  more.addEventListener('click', append);
  finder.hidden = false;
}

if (typeof document !== 'undefined') {
  const finder = document.querySelector('#site-overview .page-finder');
  if (finder) setup(finder);
}
