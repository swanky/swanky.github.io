(() => {
  const $ = (selector, el = document) => el.querySelector(selector);
  const key = 'swanky.honglou.comic.full.';
  function read(name) {
    try { return localStorage.getItem(key + name) } catch { return null }
  }
  function store(name, value) {
    try { localStorage.setItem(key + name, value); return true } catch { return false }
  }

  const gallery = $('#saved');
  const opener = $('[data-saved]');
  const saves = [...document.querySelectorAll('[data-save]')];
  const page = $('.episode');
  const number = page?.dataset.number;
  const panels = page ? [...page.querySelectorAll('.panel')] : [];
  let reader;
  const caption = el => $('.narration', el).textContent.trim();
  function favorites() {
    try {
      return JSON.parse(read('saved') || '[]').filter(x =>
        /^\d{3}$/.test(x.n) && +x.n > 0 && +x.n <= Number(gallery.dataset.total) && /^\d{2,3}[a-z]?$/.test(x.id)
        && typeof x.alt === 'string' && typeof x.line === 'string');
    } catch { return [] }
  }
  function sync() {
    const list = favorites();
    opener.textContent = page ? '收藏夾' : '我的收藏' + (list.length ? ' ' + list.length : '');
    for (const btn of saves) {
      const current = list.some(x => x.n === number && btn.closest('.panel').id === 'frame-' + x.id);
      btn.hidden = false;
      btn.textContent = current ? '已收藏' : '收藏';
      btn.setAttribute('aria-pressed', String(current));
    }
    const ul = $('ol', gallery);
    ul.replaceChildren();
    if (!list.length) ul.textContent = '在喜歡的畫格下按「收藏」，就能從這裡回去。';
    for (const {n,id,alt,line} of list) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      const img = new Image();
      const title = document.createElement('span');
      const label = document.createElement('small');
      const remove = document.createElement('button');
      a.href = gallery.dataset.base + n + '/#frame-' + id;
      a.onclick = e => {
        if (e.metaKey || e.shiftKey || e.ctrlKey || e.altKey) return;
        gallery.close();
        if (n !== number) return;
        const index = panels.findIndex(panel => panel.id === 'frame-' + id);
        if (index < 0) return;
        e.preventDefault();
        reader.go(index);
        $('.art', panels[index]).focus({preventScroll:true});
      };
      img.alt = alt;
      img.loading = 'lazy';
      img.src = gallery.dataset.art + n + '/' + n + '-' + id + '.webp';
      label.textContent = '第 ' + Number(n) + ' 回';
      title.append(label, line.length > 26 ? line.slice(0, 26) + '…' : line);
      remove.textContent = '移除';
      remove.onclick = () => toggle({n,id},true);
      a.append(img,title);
      li.append(a,remove);
      ul.append(li);
    }
  }
  let timer;
  function toggle(item, removeOnly = false) {
    const list = favorites();
    const rest = list.filter(x => x.n !== item.n || x.id !== item.id);
    const added = !removeOnly && rest.length === list.length;
    if (added) rest.unshift(item);
    const ok = store('saved', JSON.stringify(rest));
    sync();
    const notice = $('.notice');
    notice.textContent = !ok ? '瀏覽器無法儲存，請用分享複製這格的連結。' : added ? '已加入我的收藏' : '已從收藏移除';
    notice.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { notice.hidden = true }, 2400);
  }
  if (gallery.showModal) {
    opener.hidden = false;
    opener.onclick = () => { sync(); gallery.showModal() };
    for (const btn of saves) btn.onclick = () => {
      const panel = btn.closest('.panel');
      toggle({n:number,id:panel.id.slice(6),alt:$('img',panel).alt,line:caption(panel)});
    };
    sync();
    window.addEventListener('storage', e => { if (!e.key || e.key === key + 'saved') sync() });
    window.addEventListener('pageshow', sync);
  }
  for (const d of document.querySelectorAll('dialog')) d.addEventListener('click', e => {
    const box = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) d.close();
  });

  if ($('#contents')) {
    const items = [...document.querySelectorAll('.index li')];
    const query = $('#find');
    const clear = $('[data-clear]');
    const veil = $('[data-veil]');
    const ranges = $('.ranges nav');
    const start = $('[data-start]');
    $('[data-restart]').hash = 'comic';
    const entries = items.map(li => ({
      li, text: (li.textContent + li.dataset.search).replace(/\s+/g, '')
    }));
    function filter() {
      const word = query.value.normalize('NFKC').replace(/\s+/g, '');
      const digits = word.match(/^第?(\d+)回?$/);
      let count = 0;
      for (const {li, text} of entries) {
        li.hidden = digits ? +li.id !== +digits[1] : !text.includes(word);
        if (!li.hidden) count++;
      }
      clear.hidden = !word;
      ranges.hidden = !!word;
      $('.result').textContent = !word ? '' : count ? '找到 ' + count + ' 回' : '找不到這一回，試試「黛玉」或「3」。';
    }
    function revealTarget() {
      const li = document.getElementById(location.hash.slice(1));
      if (!items.includes(li)) return;
      query.value = '';
      filter();
      li.scrollIntoView();
    }
    function latest() {
      const [n, frame] = (read('last') || '').split('/');
      const current = items.find(li => li.id === n);
      if (!current || !/^\d{2,3}[a-z]?$/.test(frame)) return;
      for (const li of items) $('b', li).hidden = li !== current;
      start.href = $('a', current).href + '#frame-' + frame;
      start.textContent = '續讀第' + Number(n) + '回 →';
      $('[data-restart]').hidden = false;
    }
    const cover = () => $('.shelf').classList.toggle('veiled', veil.checked);
    veil.checked = read('veil') === 'yes';
    cover();
    veil.addEventListener('change', () => {
      cover();
      store('veil', veil.checked ? 'yes' : 'no');
    });
    veil.parentElement.hidden = false;
    $('.lookup').hidden = false;
    query.addEventListener('input', filter);
    clear.addEventListener('click', () => { query.value = ''; filter(); query.focus() });
    window.addEventListener('hashchange', revealTarget);
    window.addEventListener('pageshow', e => {
      latest();
      if (!e.persisted) revealTarget();
    });
    return;
  }

  const definition = $('#definition');
  if (definition?.showModal) {
    // 只取本回已有的詞條。詞解在另一個視窗裡，不混入分享、收藏或對讀的台詞。
    const glossary = new Map([...document.querySelectorAll('#glossary dt')].map(dt =>
      [dt.textContent, dt.nextElementSibling.textContent]));
    const terms = [...glossary.keys()].sort((a, b) => b.length - a.length);
    for (const line of page.querySelectorAll('.narration > span')) {
      let text = line.textContent;
      const parts = [];
      while (text) {
        let word, pos = text.length;
        for (const term of terms) {
          const i = text.indexOf(term);
          if (term && i >= 0 && i < pos) { pos = i; word = term }
        }
        if (!word) break;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'term';
        btn.setAttribute('aria-label', '看詞解，' + word);
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.textContent = word;
        const rest = text.slice(pos + word.length);
        const closing = rest.match(/^[，。！？、：；…」』）》】]+/u)?.[0] || '';
        // 詞解按鈕會讓瀏覽器在逗號前換行。標點跟著詞走，仍留在按鈕外。
        parts.push(text.slice(0, pos));
        if (closing) {
          const group = document.createElement('span');
          group.className = 'term-group';
          group.append(btn, closing);
          parts.push(group);
        } else {
          parts.push(btn);
        }
        text = rest.slice(closing.length);
      }
      if (parts.length) line.replaceChildren(...parts, text);
    }
    document.addEventListener('click', event => {
      const btn = event.target.closest('button.term');
      if (!btn) return;
      $('#term', definition).textContent = btn.textContent;
      $('p', definition).textContent = glossary.get(btn.textContent);
      definition.showModal();
    });
  }
  reader = window.initHonglouReader({panels, number, base:gallery.dataset.base, read, store});

  const loupe = $('#loupe');
  if (!loupe.showModal) return;
  let index;
  const view = $('.detail', loupe);
  const zoom = $('[data-zoom]', loupe);
  function magnify(on, x = .5, y = .5) {
    view.classList.toggle('magnified', on);
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? '看整格' : '放大細看';
    view.scrollLeft = on ? view.scrollWidth * x - view.clientWidth / 2 : 0;
    view.scrollTop = on ? view.scrollHeight * y - view.clientHeight / 2 : 0;
  }
  zoom.onclick = () => magnify(!view.classList.contains('magnified'));
  $('img', view).onclick = e => {
    const rect = e.target.getBoundingClientRect();
    magnify(!view.classList.contains('magnified'), (e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
  };
  function display(i) {
    if (!panels[i]) return;
    magnify(false);
    index = i;
    const panel = panels[index];
    const img = $('img', panel);
    $('img', loupe).src = img.src;
    $('img', loupe).alt = img.alt;
    $('p', loupe).replaceChildren($('.narration',panel).cloneNode(true));
    $('nav span', loupe).textContent = (i + 1) + ' ／ ' + panels.length;
    $('[data-step="-1"]').disabled = !i;
    $('[data-step="1"]').disabled = i === panels.length - 1;
    reader.go(i, false);
  }
  panels.forEach((panel, i) => $('.art', panel).addEventListener('click', e => {
    if (e.metaKey || e.shiftKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    display(i);
    loupe.showModal();
  }));
  loupe.querySelectorAll('[data-step]').forEach(b => b.onclick = () => display(index + Number(b.dataset.step)));
  loupe.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') display(index - 1);
    if (e.key === 'ArrowRight') display(index + 1);
  });
  loupe.onclose = () => {
    reader.go(index);
    $('.art', panels[index]).focus({preventScroll:true});
  };

  const dialog = $('#send');
  const link = $('#link');
  const note = $('#note');
  const native = $('[data-native]');
  const status = $('[role="status"]', dialog);
  const text = () => [note.value.trim(), link.value].filter(Boolean).join('\n');
  const manual = $('#manual');
  note.oninput = () => { manual.hidden = true; status.textContent = '' };
  for (const button of document.querySelectorAll('[data-send]')) {
    button.hidden = false;
    button.onclick = () => {
      const panel = button.closest('.panel');
      const url = new URL(location.pathname, location.origin);
      url.hash = panel ? panel.id : 'comic';
      link.value = url.href;
      $('label[for=link]').textContent = '《紅樓夢》第' + Number(number) + '回' +
        (panel ? '・第 ' + (panels.indexOf(panel) + 1) + ' 格' : '・從頭讀');
      const preview = $('img', dialog);
      preview.hidden = !panel;
      if (panel) {
        preview.src = $('img',panel).src;
        preview.alt = $('img',panel).alt;
      }
      note.value = panel ? caption(panel) : $('.desire-note p').textContent;
      manual.hidden = true;
      status.textContent = '';
      native.hidden = !navigator.share;
      dialog.showModal();
    };
  }
  link.onclick = () => link.select();
  $('[data-copy]').onclick = async () => {
    try {
      await navigator.clipboard.writeText(text());
      status.textContent = '已複製，可以貼到對話裡了。';
    } catch {
      manual.hidden = false;
      manual.value = text();
      manual.select();
      status.textContent = '請長按或用鍵盤複製選取的文字和連結。';
    }
  };
  native.onclick = async () => {
    try {
      await navigator.share({title: document.title, text: note.value.trim(), url: link.value});
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = '無法開啟分享，請改用複製。';
    }
  };
})();
