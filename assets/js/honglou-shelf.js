(() => {
  'use strict';
  const shelf = document.querySelector('#contents');
  const get = selector => shelf.querySelector(selector);
  const query = get('#find'), state = get('#reading-state'), veil = get('[data-veil]');
  const results = get('#frame-hits'), list = get('#frame-hits ol'), more = get('#frame-hits button');
  const key = 'swanky.honglou.comic.full.';
  function read(name) {
    try { return localStorage.getItem(key + name) } catch { return null }
  }
  const normalize = value => value.normalize('NFKC').replace(/\s+/g, '');
  const chapters = [...get('#chapters').children].map(li => ({
    li, link: li.querySelector('a'), label: li.dataset.label,
    title: normalize(li.querySelector('h3').textContent + li.querySelector('p').textContent)
  }));
  function view(gallery) {
    get('#chapters').classList.toggle('large-covers', gallery);
    get('#compact-view').setAttribute('aria-pressed', String(!gallery));
    get('#gallery-view').setAttribute('aria-pressed', String(gallery));
  }
  for (const button of get('.shelf-options').querySelectorAll('button')) {
    button.onclick = () => {
      view(button.id === 'gallery-view');
      try { localStorage.setItem(key + 'view', button.id) } catch {}
    };
  }
  view(read('view') === 'gallery-view');

  let hits = [];
  function appendHits() {
    for (const hit of hits.slice(list.childElementCount, list.childElementCount + 8)) {
      const li = document.createElement('li'), link = document.createElement('a');
      const label = document.createElement('small'), line = document.createElement('span');
      link.href = hit.href;
      label.textContent = hit.label + ' · 第 ' + hit.number + ' 格';
      const {text, at, length} = hit;
      const start = Math.max(0, at - 10), end = at + length + 18;
      line.textContent = (start ? '…' : '') + text.slice(start, end) + (text.length > end ? '…' : '');
      link.append(label, line);
      li.append(link);
      list.append(li);
    }
    more.hidden = list.childElementCount >= hits.length;
  }
  more.onclick = appendHits;
  function refresh() {
    const word = normalize(query.value);
    const digits = word.match(/^第?(\d+)回?$/);
    hits = [];
    list.replaceChildren();
    let count = 0;
    for (const chapter of chapters) {
      const {li, label, link} = chapter;
      const done = read('finished.' + Number(li.id)) === 'true';
      li.querySelector('[data-finished]').hidden = !done;
      li.hidden = state.value !== 'all' && (state.value === 'finished') !== done;
      if (li.hidden) continue;
      if (digits) li.hidden = Number(li.id) !== Number(digits[1]);
      else if (word && veil.checked) li.hidden = !label.includes(word);
      else if (word) {
        // Only parse the compact, text-only index when a phrase is requested.
        const [hook, frames] = chapter.index ??= JSON.parse(li.dataset.search);
        const before = hits.length;
        frames.forEach(([id, ...fields], i) => {
          const field = fields.find(s => normalize(s).includes(word));
          if (!field) return;
          const text = field.replace(/\s+/g, '');
          hits.push({href:link.href + '#frame-' + id, label, number:i + 1,
            text, at:normalize(text).indexOf(word), length:word.length});
        });
        li.hidden = before === hits.length && !(label + chapter.title + normalize(hook)).includes(word);
      }
      if (!li.hidden) count++;
    }
    results.hidden = !hits.length;
    appendHits();
    get('.ranges nav').hidden = !!word || state.value !== 'all';
    get('.shelf-options [role=group]').hidden = veil.checked;
    query.placeholder = veil.checked ? '輸入回數' : '回數、人物、情節或台詞';
    get('.result').textContent = veil.checked && word && !digits && !count
      ? '隱藏劇情時只能找回數。取消勾選就能找台詞。'
      : !count ? (word ? '找不到符合的回目，試試別的詞或閱讀進度。' : '目前沒有符合這個進度的回目。')
      : hits.length ? '找到 ' + count + ' 回、' + hits.length + ' 格。點一句就能跳到那一格。'
      : word || state.value !== 'all' ? '找到 ' + count + ' 回' : '';
  }
  get('.shelf-options').hidden = false;
  // The existing reader handles its own reset, resume link and saved panels.
  query.addEventListener('input', refresh);
  get('[data-clear]').addEventListener('click', refresh);
  veil.addEventListener('change', refresh);
  state.addEventListener('change', refresh);
  window.addEventListener('storage', e => { if (!e.key || e.key.startsWith(key + 'finished.')) refresh() });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('hashchange', () => {
    if (chapters.some(({li}) => '#' + li.id === location.hash)) state.value = 'all';
    refresh();
  });
  refresh();
})();
