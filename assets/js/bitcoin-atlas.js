// Each choice starts with the same two 1,000-sat channels. The example omits fees.
export function simulatePayment(value) {
  const ok = Number.isSafeInteger(value) && value > 0 && value <= 300;
  const amount = ok ? value : 0;
  return { ok, first: [800 - amount, 200 + amount], second: [300 - amount, 700 + amount] };
}

function initPayment(root) {
  const answer = root.querySelector('#answer');
  const choices = root.querySelectorAll('[data-money]');
  const channels = root.querySelector('.ba-channels');
  const rods = ['a', 'b'].map(key => root.querySelectorAll('[data-rod=' + key + '] u'));
  // One bead is 100 sats. Beads on the left belong to the person named on the left.
  function moveBeads(first, second, value, ok) {
    [first, second].forEach((balance, rod) => {
      rods[rod].forEach((bead, k) => {
        const left = balance[0] / 100;
        bead.classList.toggle('is-right', k >= left);
        bead.classList.toggle('is-try', !ok && value > 0 && k < left && k >= left - value / 100);
      });
    });
    channels.classList.remove('is-stuck');
    if (value && !ok) {
      void channels.offsetWidth;
      channels.classList.add('is-stuck');
    }
  }
  function pay(value) {
    const { ok, first, second } = simulatePayment(value);
    root.querySelector('#left1').textContent = '你　' + first[0];
    root.querySelector('#right1').textContent = '小林　' + first[1];
    root.querySelector('#left2').textContent = '小林　' + second[0];
    root.querySelector('#right2').textContent = '店家　' + second[1];
    root.querySelector('#aBar').style.width = first[0] / 10 + '%';
    root.querySelector('#bBar').style.width = second[0] / 10 + '%';
    moveBeads(first, second, value, ok);
    choices.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.money) === value)));
    answer.classList.toggle('ba-bad', value > 300);
    if (!value) {
      answer.textContent = '選一個金額，看看哪一段會先卡住。';
    } else if (ok) {
      answer.textContent = '付款成功。店家多了 ' + value + ' 聰。小林一邊收、一邊付，兩條通道加起來仍有 500 聰。' +
        (second[0] ? '沿用付款後的餘額，同方向還能再付 ' + second[0] + ' 聰。' : '沿用付款後的餘額，同方向連 1 聰也送不過去了。') +
        '改選金額會從起點重算。';
    } else {
      answer.textContent = '這條路付不過去。小林在第二條通道只能付 300 聰，少了 ' +
        (value - 300) + ' 聰。兩條通道都維持原來的餘額。';
    }
  }
  choices.forEach(button => button.addEventListener('click', () => pay(Number(button.dataset.money))));
  const reset = root.querySelector('#restore');
  reset.addEventListener('click', () => pay(0));
  reset.hidden = root.querySelector('.ba-pick').hidden = false;
  pay(0);
}

// The opening wall: pick a kind of contribution and the people who did it stay lit, with names.
function initWall(root) {
  const wall = root.querySelector('#mosaic');
  const box = root.querySelector('[data-lights]');
  const tiles = wall.querySelectorAll('a');
  const buttons = box.querySelectorAll('button');
  const list = root.querySelector('[data-lit]');
  function light(key) {
    wall.classList.toggle('is-sorted', key !== 'all');
    tiles.forEach(tile => tile.classList.toggle('is-lit', tile.dataset.topics.split(' ').includes(key)));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.light === key)));
    list.textContent = key === 'all' ? '' : [...wall.querySelectorAll('.is-lit .ba-wall__name')].map(name => name.textContent.trim()).join('、');
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    light(button.getAttribute('aria-pressed') === 'true' ? 'all' : button.dataset.light);
    // On a phone the buttons sit under the wall. Bring the whole wall back so the lit people are in view.
    const { top, bottom } = wall.getBoundingClientRect();
    if (top < 60 && bottom <= box.getBoundingClientRect().top) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      wall.scrollIntoView({ block: 'start', behavior: calm ? 'instant' : 'smooth' });
    }
  }));
  box.hidden = false;
}

// Releasing a version changes some computers over time. Yours changes only when you press the button.
function initRelease(root) {
  const lab = root.querySelector('[data-release-lab]');
  const net = root.querySelector('[data-net]');
  const release = lab.querySelector('[data-release]');
  const adopt = lab.querySelector('[data-adopt]');
  const note = lab.querySelector('[data-release-note]');
  function show(released, mine) {
    net.classList.toggle('is-released', released);
    net.classList.toggle('is-mine', mine);
    release.textContent = released ? '重來' : '發布新版';
    adopt.setAttribute('aria-pressed', String(mine));
    adopt.disabled = !released;
    note.textContent = mine ? '使用者決定採用，你的電腦才換成新版。'
      : released ? '發布新版不會讓所有節點自動升級。你的電腦還是舊版。' : '';
  }
  release.addEventListener('click', () => show(!net.classList.contains('is-released'), false));
  adopt.addEventListener('click', () => show(true, adopt.getAttribute('aria-pressed') !== 'true'));
  lab.hidden = false;
}

function initIndex(root, entries) {
  const works = root.querySelector('#works');
  const query = root.querySelector('#query');
  const topic = root.querySelector('#topic');
  const all = root.querySelector('#all');
  const ranking = root.querySelector('#ranking');
  const groups = new Map();
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const index = entries.map(entry => ({
    entry,
    face: normalize(entry.querySelector('.ba-card').textContent),
    topics: entry.dataset.topics.split(' '),
    text: normalize(entry.dataset.keywords + entry.querySelector('.ba-identity').textContent +
      entry.querySelector('.ba-person > p').textContent)
  }));

  // Move the original details, keeping one stable fragment and one set of links per person.
  function groupByTier() {
    for (const entry of [...entries].sort((a, b) => a.dataset.idx - b.dataset.idx)) {
      const { tier, tierLabel } = entry.dataset;
      if (!groups.has(tier)) {
        const band = document.createElement('section');
        band.className = 'ba-band';
        const heading = document.createElement('h3');
        heading.textContent = tier === 'COMMUNITY' ? '社群' : tier;
        const label = document.createElement('small');
        label.textContent = tierLabel;
        heading.append(label);
        const deck = document.createElement('div');
        deck.className = 'ba-deck';
        band.append(heading, deck);
        works.before(band);
        groups.set(tier, deck);
      }
      groups.get(tier).append(entry);
    }
  }

  function filter() {
    const term = normalize(query.value);
    let count = 0;
    let inside = 0;
    for (const item of index) {
      item.entry.hidden = !item.text.includes(term) ||
        (topic.value !== 'all' && !item.topics.includes(topic.value));
      if (item.entry.hidden) continue;
      count++;
      // 卡面只印序號、作品和姓名。合著者或主題對上的，另外告訴讀者。
      if (term && !item.face.includes(term)) inside++;
    }
    for (const deck of groups.values()) {
      deck.parentElement.hidden = !deck.querySelector('.ba-entry:not([hidden])');
    }
    root.querySelector('#match').textContent = '顯示 ' + count + ' 人，共 ' + entries.length + ' 人' +
      (inside ? '。有 ' + inside + ' 張卡面沒寫這個字，是介紹或相關主題對上的。' : '');
    root.querySelector('#empty').hidden = count > 0;
  }

  function arrange(ranked) {
    if (ranked === works.hidden) return;
    ranking.setAttribute('aria-pressed', String(ranked));
    all.setAttribute('aria-pressed', String(!ranked));
    works.hidden = ranked;
    root.querySelector('#caution').hidden = !ranked;
    if (ranked) {
      groupByTier();
    } else {
      works.append(...entries);
      for (const deck of groups.values()) deck.parentElement.remove();
      groups.clear();
    }
    filter();
  }

  all.addEventListener('click', () => arrange(false));
  ranking.addEventListener('click', () => arrange(true));
  query.addEventListener('input', filter);
  topic.addEventListener('change', filter);
  root.querySelector('#clear').addEventListener('click', () => {
    query.value = '';
    topic.value = 'all';
    filter();
    query.focus();
  });
  filter();
  root.querySelectorAll('[data-filter]').forEach(control => { control.hidden = false; });
}

function initProfiles(root, entries) {
  const dialog = root.querySelector('#profile');
  if (!dialog.showModal) return;
  const detail = root.querySelector('#detail');
  const copy = root.querySelector('#copy-person');
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const current = () => byId.get(location.hash.slice(1));
  let prior = '';
  function show(entry) {
    if (!dialog.open && !current()) prior = location.hash;
    history.replaceState(history.state, '', '#' + entry.id);
    const article = entry.querySelector('.ba-person').cloneNode(true);
    article.querySelector('h3').id = 'profile-name';
    detail.replaceChildren(article);
    root.querySelector('#position').textContent = '人物　' + entry.dataset.idx.padStart(2, '0') + ' / ' + entries.length;
    copy.textContent = '複製連結';
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('[autofocus]').focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    if (current()) history.replaceState(history.state, '', location.pathname + location.search + prior);
    detail.replaceChildren();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  copy.addEventListener('click', async () => {
    const url = location.href;
    try {
      await navigator.clipboard.writeText(url);
      if (url === location.href) copy.textContent = '已複製';
    } catch {
      if (url === location.href) window.prompt('請複製這個人物連結', url);
    }
  });
  root.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    const entry = link ? byId.get(link.hash.slice(1)) : event.target.closest('.ba-card')?.parentElement;
    if (entry) {
      event.preventDefault();
      show(entry);
    } else if (link && dialog.open) {
      dialog.close();
    }
  });
  function followFragment() {
    if (current()) show(current());
    else if (dialog.open) dialog.close();
  }
  window.addEventListener('hashchange', followFragment);
  followFragment();
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.btc-atlas');
  if (root) {
    const entries = Array.from(root.querySelectorAll('.ba-entry'));
    initWall(root);
    initRelease(root);
    initPayment(root);
    initIndex(root, entries);
    initProfiles(root, entries);
  }
}
