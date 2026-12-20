(() => {
  const box = document.querySelector('#charlist');
  const input = box.querySelector('input');
  const chapter = box.querySelector('select');
  const links = document.querySelector('#cast-chapter-links');
  const reader = links.querySelector('a');
  const base = reader.href;
  const cards = [...document.querySelectorAll('#cast-main [data-names]')];
  const groups = [...document.querySelectorAll('.cast-group')];
  const profiles = document.querySelector('#profiles');
  const comic = document.querySelector('#comic-cast');
  const normalize = s => s.trim().replaceAll('丢', '丟').replaceAll('儿', '兒');
  let browsing = null;

  function filter() {
    const q = normalize(input.value);
    const current = chapter.value;
    const active = !!(q || current);
    links.hidden = !current;
    if (current) reader.href = base + current + '/';
    if (active && !browsing) browsing = groups.map(group => group.open);
    let count = 0;
    const exact = q && cards.some(c => normalize(c.dataset.names).split('、').includes(q));
    for (const card of cards) {
      const match = normalize(card.dataset.names).includes(q) ||
        (!exact && normalize(card.querySelector('p').textContent).includes(q));
      card.hidden = !match || (!!current && card.dataset.frame.slice(4,7) !== current);
      if (!card.hidden) count++;
    }
    groups.forEach((group, i) => {
      const matches = group.querySelectorAll('[data-names]:not([hidden])').length;
      group.querySelector('summary span').textContent = matches;
      group.hidden = !matches;
      if (active) group.open = !!matches;
      else if (browsing) group.open = browsing[i];
    });
    if (!active) browsing = null;
    const profileCount = profiles.querySelectorAll('[data-names]:not([hidden])').length;
    profiles.hidden = !profileCount;
    profiles.querySelector('h2 small').textContent = profileCount + ' 人';
    comic.hidden = count === profileCount;
    comic.querySelector('h2 small').textContent = (count - profileCount) + ' 筆人物與情節線索';
    for (const el of document.querySelectorAll('[data-cast-context]')) el.hidden = active;
    document.querySelector('#cast-count').textContent = !active ? '' : count ? '找到 ' + count + ' 筆'
      : current ? '本回沒有相符選景，可直接讀本回漫畫。' : '查無結果，試試姓氏或別稱。';
  }
  function clear() {
    input.value = chapter.value = '';
    filter();
  }
  input.addEventListener('input', filter);
  chapter.addEventListener('change', filter);
  box.querySelector('button').addEventListener('click', () => { clear(); input.focus(); });
  links.querySelector('button').addEventListener('click', () => { chapter.value = ''; filter(); });
  for (const link of document.querySelectorAll('.cast-mast a[href^="#"], .cast-map a, .cast-caption a, .cast-ensemble figcaption a')) {
    link.addEventListener('click', clear);
  }
  function revealTarget() {
    const card = document.getElementById(location.hash.slice(1));
    if (card?.matches('.cast-profile[hidden]')) {
      clear();
      card.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealTarget);
  window.addEventListener('pageshow', () => { filter(); revealTarget(); });
  document.querySelector('.cast-shortcut').hidden = false;
  box.hidden = false;
  filter();
})();
