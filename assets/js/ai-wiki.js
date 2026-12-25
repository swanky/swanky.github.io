// Search the rendered lessons locally. Full lists and permanent term links also work without JS.
export function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/臺/g, '台').replace(/[^\p{L}\p{N}]/gu, '');
}

export function indexEntry({ name, aliases, text, topic }) {
  const keys = aliases.map(normalize).filter(Boolean);
  const title = normalize(name);
  const body = normalize(text);
  return { title, keys, body, topic: normalize(topic || '') };
}

export function matchEntry(entry, query) {
  const value = normalize(query);
  if (!value) return 1;
  const { title, keys, body, topic } = entry;
  if (title === value) return 10;
  if (keys.includes(value)) return 9;
  if (title.includes(value)) return 8;
  if (topic === value || keys.some(key => key.includes(value))) return 7;
  if (body.includes(value)) return 6;
  // Allow a complete question around a useful alias, e.g.「AI 怎麼忘記前面說過的話？」.
  if ([title, ...keys].some(key => key.length >= 3 && value.includes(key))) return 4;
  const words = query.split(/\s+/).map(normalize).filter(Boolean);
  if (words.length > 1 && words.every(word =>
    [title, ...keys, body, topic].some(part => part.includes(word)))) return 2;
  return 0;
}

function setup(root) {
  const input = root.querySelector('#aiw-query');
  const controls = root.querySelector('.aiw-find');
  const suggestions = controls.querySelectorAll('[data-find]');
  const status = root.querySelector('[data-status]');
  const empty = root.querySelector('.aiw-empty');
  const results = root.querySelector('#aiw-results');
  const browsing = root.querySelectorAll('[data-browse]');
  const concepts = root.querySelector('#concepts');
  const lists = ['questions', 'terms'].map(id => {
    const section = root.querySelector('#' + id);
    const grid = section.querySelector('.aiw-grid');
    const link = root.querySelector('a[href="#' + id + '"]');
    const items = Array.from(grid.children, node => ({
      node, index: indexEntry({
        name: node.dataset.name,
        aliases: node.dataset.aliases.split('|'),
        topic: node.dataset.topic,
        text: node.dataset.text || node.querySelector('[data-definition]').textContent
      })
    }));
    return { section, grid, link, items };
  });

  function update() {
    const query = input.value.trim();
    for (const node of browsing) node.hidden = Boolean(query);
    const [questions, terms] = lists.map(({ section, grid, link, items }) => {
      const ranking = items.map(item => ({ node: item.node, score: matchEntry(item.index, query) }));
      ranking.sort((a, b) => b.score - a.score);
      const count = ranking.filter(item => item.score > 0).length;
      for (const { node, score } of ranking) node.hidden = !score;
      grid.replaceChildren(...ranking.map(item => item.node));
      section.hidden = !count;
      link.hidden = !count;
      link.querySelector('span').textContent = String(count);
      return { section, count, top: ranking[0]?.score || 0 };
    });
    const first = terms.top > questions.top ? terms.section : questions.section;
    if (results.firstElementChild !== first) results.prepend(first);
    if (!query && concepts.nextElementSibling !== terms.section) terms.section.before(concepts);
    empty.hidden = Boolean(questions.count || terms.count);
    status.textContent = empty.hidden
      ? '找到 ' + questions.count + ' 道問題和 ' + terms.count + ' 個名詞'
      : '找不到相符的問題或名詞';
    for (const button of suggestions) {
      button.setAttribute('aria-pressed', String(button.dataset.find === query));
    }
  }

  function show(query) {
    input.value = query;
    update();
    input.focus();
  }
  function revealHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !root.contains(target)) return;
    const hidden = target.closest('[hidden]');
    const route = target.matches('details.aiw-route');
    if (hidden && (results.contains(target) || target.closest('[data-browse]'))) {
      input.value = '';
      update();
    }
    if (route) target.open = true;
    if (hidden || route) target.scrollIntoView();
  }
  controls.hidden = false;
  input.addEventListener('input', event => { if (!event.isComposing) update(); });
  input.addEventListener('compositionend', update);
  for (const button of suggestions) {
    button.addEventListener('click', () => show(input.value === button.dataset.find ? '' : button.dataset.find));
  }
  for (const button of root.querySelectorAll('[data-reset]')) {
    button.addEventListener('click', () => show(''));
  }
  window.addEventListener('hashchange', revealHash);
  // Selecting the same fragment twice does not fire hashchange.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link?.hash && link.href === location.href && !event.ctrlKey && !event.metaKey &&
        !event.shiftKey && !event.altKey && !event.defaultPrevented) revealHash();
  });
  window.addEventListener('pageshow', () => {
    if (input.value) update();
    revealHash();
  });
  // 從 AI 大廳的搜尋框過來：?q= 帶著要查的字
  const asked = new URLSearchParams(location.search).get('q');
  if (asked) input.value = asked.slice(0, 100);
  if (input.value) update();
  revealHash();
  if (asked) results.scrollIntoView();
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('main.aiw');
  if (root?.querySelector('#aiw-query')) setup(root);
}
