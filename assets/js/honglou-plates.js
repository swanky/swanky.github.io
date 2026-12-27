// 同一格在每個版本只畫一次。依正文順序決定首見段，續引留可往返的連結。
(() => {
  'use strict';
  const reader = document.getElementById('chapter-body');
  const toggle = document.getElementById('illustrate');
  const pane = document.getElementById('book-pair');
  const status = document.getElementById('plate-status');
  if (!reader || !toggle || !pane || !window.BookComicData) return;
  const {work, version, number} = pane.dataset;
  const paragraphs = [...reader.querySelectorAll('p[id^="p-"]')];
  const preference = 'swanky.honglou.illustrated';
  const params = new URL(location.href).searchParams;
  let wanted = params.get('art') === '1';
  try {
    if (params.has('art')) localStorage.setItem(preference, String(wanted));
    else wanted = localStorage.getItem(preference) === 'true';
  } catch { /* 私密瀏覽仍可使用當頁按鈕。 */ }
  let paired = !pane.hidden;
  let built = false, pending = false;
  const additions = [];
  const figures = new Map(), retryable = new Set();
  let reading;
  const previous = history.state?.hlPlate;
  const returning = previous?.version === version && previous?.number === number &&
    performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const topEdge = () => (document.querySelector('.bk-topbar')?.getBoundingClientRect().bottom || 0) + 8;

  // 同一段可能有多條導讀線索。只在本版、本段能對到唯一一格時換圖。
  const groups = new Map(paragraphs.map(p => [p.id, new Map()]));
  let clue;
  function followClue() {
    if (!clue || !built) return;
    const {id, quote} = clue;
    clue = null;
    if (!quote || !groups.has(id)) return;
    // 續引也要一起判斷，例如第四回「護官符」同時出現在兩格的摘句中。
    const matches = [...groups.get(id).values()].filter(frame => frame.sources.some(ref =>
      ref.edition === version && ref.chapter === number && ref.id === id && ref.quote?.includes(quote)));
    if (matches.length === 1) figures.get(id)?.select(matches[0].id);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('.reading-entry a[data-quote]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    clue = {id: link.hash.slice(1), quote: link.dataset.quote};
    followClue();
  });

  function el(tag, text) {
    const node = document.createElement(tag);
    if (tag === 'button') node.type = 'button';
    if (text) node.textContent = text;
    return node;
  }
  const label = p => '第 ' + Number(p.id.slice(-4)) + ' 段';
  function insert(p, node) {
    node.hidden = true;
    p.before(node);
    additions.push(node);
  }

  const zoom = el('dialog');
  zoom.className = 'hl-zoom';
  zoom.setAttribute('aria-label', '放大漫畫');
  const close = el('button', '關閉'), size = el('button', '原尺寸');
  const controls = el('div');
  const large = el('img');
  controls.append(close, size);
  zoom.append(controls, large);
  size.onclick = () => {
    const full = zoom.classList.toggle('hl-full');
    size.textContent = full ? '看全圖' : '原尺寸';
    zoom.scrollLeft = (zoom.scrollWidth - zoom.clientWidth) / 2;
    zoom.scrollTop = (zoom.scrollHeight - zoom.clientHeight) / 2;
  };
  close.onclick = () => zoom.close();
  zoom.onclick = e => { if (e.target === zoom) zoom.close(); };
  zoom.onclose = () => large.removeAttribute('src');

  // 先按本版段號歸組，同一段內保留漫畫順序。引文多次指到同一段也只顯示一張。
  function distribute(frames) {
    for (const frame of frames) {
      for (const ref of frame.sources) {
        if (ref.edition === version && ref.chapter === number) {
          groups.get(ref.id)?.set(frame.id, frame);
        }
      }
    }
    const owners = new Map();
    for (const p of paragraphs) {
      const fresh = [], shared = [];
      for (const frame of groups.get(p.id).values()) {
        if (owners.has(frame.id)) shared.push(owners.get(frame.id));
        else {
          const item = {frame, p, links: []};
          owners.set(frame.id, item);
          fresh.push(item);
        }
      }
      if (shared.length) references(p, shared);
      if (fresh.length) plate(p, fresh);
    }
    if (!owners.size) throw new Error('Missing comic references');
    document.body.append(zoom);
    built = true;
    followClue();
  }

  function references(p, shared) {
    const links = el(shared.length > 1 ? 'details' : 'div');
    links.className = 'hl-shared';
    links.dataset.passage = p.id;
    const summary = shared.length > 1 && el('summary', '回看前文配圖（' + shared.length + ' 張）');
    if (summary) links.append(summary);
    for (const item of shared) {
      const jump = el('button', '回看' + label(item.p) + '配圖（漫畫第 ' + item.frame.panel + ' 格）↑');
      jump.dataset.figure = item.frame.id;
      jump.title = item.frame.alt;
      jump.setAttribute('aria-label', jump.textContent + '，' + item.frame.alt);
      jump.onclick = () => {
        if (!item.show()) return;
        if (summary) links.open = false;
        const back = el('button', '回到' + label(p) + ' ↓');
        back.dataset.backToText = '';
        back.onclick = () => {
          (summary || jump).focus({preventScroll: true});
          p.scrollIntoView({behavior: 'instant'});
          back.remove();
        };
        item.caption.querySelector('[data-back-to-text]')?.remove();
        item.caption.append(back);
      };
      item.links.push(jump);
      links.append(jump);
    }
    insert(p, links);
  }

  function plate(p, choices) {
    const figure = el('figure'), expand = el('button'), caption = el('figcaption');
    const source = el('a', label(p)), jump = el('a');
    const last = el('button', '上張'), count = el('span'), next = el('button', '下張');
    const all = [...choices], retry = el('button');
    retry.hidden = true;
    figure.className = 'hl-plate';
    figure.dataset.for = p.id;
    expand.className = 'hl-enlarge';
    source.href = '#' + p.id;
    count.setAttribute('aria-live', 'polite');
    caption.append(source, jump, last, count, next, retry);
    figure.append(expand, caption);
    insert(p, figure);
    const requested = returning && previous.id === p.id ? previous.frame : params.get('frame');
    let index = Math.max(0, choices.findIndex(item => item.frame.id === requested));
    jump.onclick = () => {
      const hlPlate = {version, number, id: p.id, frame: figure.dataset.frame, top: figure.getBoundingClientRect().top};
      history.replaceState({...history.state, hlPlate}, '');
    };
    function restore(keepCurrent = false) {
      retryable.delete(restore);
      retry.hidden = true;
      const failed = all.findIndex(f => !choices.includes(f));
      choices = [...all];
      for (const item of all) for (const link of item.links) link.disabled = false;
      const current = keepCurrent ? choices.findIndex(item => item.frame.id === figure.dataset.frame) : -1;
      index = current >= 0 ? current : Math.max(0, failed);
      draw();
    }
    retry.onclick = () => restore();
    function draw() {
      const item = choices[index];
      const {frame} = item;
      const img = el('img');
      img.alt = frame.alt;
      img.width = frame.width;
      img.height = frame.height;
      img.loading = 'lazy';
      img.decoding = 'async';
      figure.dataset.frame = frame.id;
      jump.hidden = expand.hidden = false;
      if (!retry.hidden) retry.textContent = '重試缺圖';
      jump.textContent = '讀漫畫第 ' + frame.panel + ' 格 ↗';
      jump.href = frame.href;
      last.hidden = next.hidden = count.hidden = choices.length === 1;
      count.textContent = (index + 1) + '／' + choices.length;
      expand.setAttribute('aria-label', '放大漫畫，' + frame.alt);
      expand.onclick = () => {
        zoom.classList.remove('hl-full');
        size.textContent = '原尺寸';
        large.alt = img.alt;
        large.src = img.src;
        zoom.showModal();
        zoom.scrollTop = 0;
        zoom.scrollLeft = 0;
      };
      img.onerror = () => {
        if (expand.firstChild !== img) return;
        for (const link of item.links) link.disabled = true;
        choices.splice(index, 1);
        retryable.add(restore);
        retry.hidden = false;
        // 只自動試下一張，連續失敗時讓讀者選擇何時重試。
        if (!choices.length || all.length - choices.length >= 2) {
          delete figure.dataset.frame;
          jump.hidden = expand.hidden = next.hidden = last.hidden = count.hidden = true;
          retry.textContent = '配圖暫時無法載入，重試';
          return;
        }
        index %= choices.length;
        draw();
      };
      expand.replaceChildren(img);
      img.src = frame.src;
    }
    function select(id) {
      const target = choices.findIndex(item => item.frame.id === id);
      if (target < 0 || !figure.isConnected) return false;
      if (index !== target || expand.hidden) { index = target; draw(); }
      return true;
    }
    for (const item of choices) {
      item.caption = caption;
      item.show = () => {
        if (!select(item.frame.id)) return false;
        expand.focus({preventScroll: true});
        figure.scrollIntoView({behavior: 'instant'});
        return true;
      };
    }
    figures.set(p.id, {figure, select});
    last.onclick = () => { index = (index + choices.length - 1) % choices.length; draw(); };
    next.onclick = () => { index = (index + 1) % choices.length; draw(); };
    draw();
  }

  // 切換圖文與對照欄時守住正在讀的段落，保留各段上一次選的圖。
  function display() {
    const show = wanted && !paired;
    toggle.setAttribute('aria-pressed', String(show));
    toggle.textContent = show ? '回純文字' : '圖文逐段讀';
    if (!built && show && !pending) {
      pending = true;
      status.textContent = '正在找本回配圖…';
      window.BookComicData.forText(work, version, number).then(frames => {
        distribute(frames);
        status.textContent = '';
        display();
        if (wanted && !paired && returning && figures.has(previous.id)) {
          const f = figures.get(previous.id).figure;
          window.scrollBy({top:f.getBoundingClientRect().top - previous.top, behavior:'instant'});
        } else if (wanted && !paired && params.get('art') === '1' && !params.has('quote')) {
          const plate = additions.find(n => n.dataset.for === location.hash.slice(1));
          if (plate) plate.scrollIntoView({behavior: 'instant'});
        }
      }).catch(() => {
        wanted = false;
        display();
        status.textContent = '配圖暫時無法載入。可以繼續讀原文，或再按一次試試。';
      }).finally(() => { pending = false; });
    }
    if (!built) return;
    const top = topEdge();
    // 由漫畫、書摘或導讀連到長段落中間時，取圖前原句可能已經捲到眼前。
    const quote = [...(window.CSS?.highlights?.get('bk-quote') || [])].find(range => {
      const rect = range.getBoundingClientRect();
      return rect.bottom > top && rect.top < window.innerHeight;
    });
    const anchor = quote || (reader.getBoundingClientRect().top <= top &&
      paragraphs.find(p => p.getBoundingClientRect().bottom > top));
    const before = anchor && anchor.getBoundingClientRect().top;
    for (const node of additions) node.hidden = !show;
    if (anchor) {
      const y = !quote && !show && before > top ? top : before;
      window.scrollBy({top: anchor.getBoundingClientRect().top - y, behavior: 'instant'});
    }
  }
  document.addEventListener('pair:open', event => {
    if (paired) return;
    if (wanted && built && event.detail) {
      const top = topEdge();
      for (const [id, {figure}] of figures) {
        const box = figure.getBoundingClientRect();
        if (box.top > innerHeight * .4) break;
        if (box.bottom <= top + 48 || !figure.dataset.frame) continue;
        const paragraph = document.getElementById(id);
        reading = {figure, paragraph, top:box.top};
        Object.assign(event.detail, {paragraph, frame:figure.dataset.frame});
        break;
      }
    }
    paired = true;
    display();
    if (reading) reading.paragraph.scrollIntoView({behavior:'instant'});
  });
  document.addEventListener('pair:close', event => {
    if (!paired) return;
    paired = false;
    display();
    if (wanted && reading && reading.paragraph === event.detail?.paragraph) {
      figures.get(reading.paragraph.id).select(event.detail.frame);
      window.scrollBy({top:reading.figure.getBoundingClientRect().top - reading.top, behavior:'instant'});
    }
    reading = null;
  });
  toggle.onclick = () => {
    wanted = paired || !wanted;
    if (wanted) for (const retry of [...retryable]) retry(true);
    if (paired) document.dispatchEvent(new CustomEvent('pair:read-inline'));
    else display();
    try { localStorage.setItem(preference, String(wanted)); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('art', wanted ? '1' : '0');
    history.replaceState(history.state, '', url);
  };
  toggle.hidden = false;
  display();
})();
