// The main reader owns its location, notes and bookmarks. The companion pane
// can follow it, but never writes to the original paragraphs or reading history.
(() => {
  'use strict';
  const pane = document.getElementById('book-pair');
  const api = window.BookComicData;
  if (!pane || !api) return;
  const {work, number, side, version} = pane.dataset;
  const comic = side === 'comic';
  const main = document.querySelectorAll(comic ? '[data-pair-id]' : '#chapter-body p[id^="p-"]');
  if (!main.length) return;
  const find = s => pane.querySelector(s);
  const rail = find('.pair-body'), status = find('.pair-status');
  const follow = find('[data-pair-follow]'), scopes = [...pane.querySelectorAll('[data-pair-scope]')];
  const editions = [...pane.querySelectorAll('[data-pair-ed]')];
  const sources = new Map(), pages = new Map(), cards = new Map();
  const reader = document.getElementById('chapter-body');
  const old = document.getElementById('parallel');
  const buttons = [...document.querySelectorAll('[data-pair-open]')];
  const element = (tag, value, cls) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (cls) el.className = cls;
    return el;
  };
  function link(label, href) {
    const el = element('a', label);
    el.href = href;
    return el;
  }
  function action(label, click) {
    const button = element('button', label);
    button.type = 'button';
    button.onclick = click;
    return button;
  }
  function relation(r) {
    return r.review === 'candidate' ? '待核' : r.relation === 'abridged' ? '略寫'
      : r.relation === 'context' ? '參讀' : '';
  }
  const para = id => '第 ' + Number(id.slice(-4)) + ' 段';
  const chapter = n => '第 ' + Number(n) + ' 回';
  const key = f => f.chapter + '/' + f.id;
  const here = r => r.edition === version && r.chapter === number;
  const name = f => (f.page ? '第 ' + f.page + ' 頁 · ' : '') + '第 ' + f.panel + ' 格';
  const at = node => node.getBoundingClientRect().top;
  function align(node) {
    if (node) rail.scrollTop += at(node) - at(rail) - 12;
  }
  let current, launcher, tick, edition = version, revision = 0;
  let frames, all, scope = 'all', activePage, selected, followOn = true, incomplete;
  function following(on) {
    followOn = on;
    follow.setAttribute('aria-pressed', String(on));
    follow.textContent = on ? '跟隨閱讀' : (comic ? '回到這格' : '回到這段');
  }
  // The scroll containers have deliberately separate lifetimes. Only a direct
  // gesture inside the companion pane suspends following.
  for (const type of ['wheel','touchmove','pointerdown']) {
    rail.addEventListener(type, () => following(false), {passive:true});
  }
  rail.addEventListener('keydown', e => {
    if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)) following(false);
  });
  function nearest() {
    if (reader?.hasAttribute('data-peek')) {
      const origin = document.getElementById(location.hash.slice(1));
      if (origin && reader.contains(origin) && origin.matches('p[id^="p-"]')) return origin;
    }
    const line = Math.min(innerHeight, at(pane) || innerHeight) * .38;
    let best, gap = Infinity;
    for (const el of main) {
      const rect = el.getBoundingClientRect();
      if (!rect.height) continue;
      const d = Math.max(rect.top - line, line - rect.bottom, 0);
      if (d < gap) { best = el; gap = d; }
      if (!gap || rect.top > line) break;
    }
    return best || main[0];
  }
  function tagged(node) {
    current?.classList.remove('pair-current');
    current = node;
    current.classList.add('pair-current');
  }
  function error() {
    activePage = null;
    selected = null;
    cards.clear();
    status.textContent = '對照暫時沒載入。';
    rail.replaceChildren(action('重新載入', () => sync(current, true)));
  }
  async function readPage(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error('text');
    const t = document.createElement('template');
    t.innerHTML = await response.text();
    const body = t.content.querySelector('#chapter-body');
    body.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
    const paragraphs = Array.from(body.querySelectorAll('p[id^="p-"]'), p => [p.id, p.textContent]);
    if (!paragraphs.length) throw Error('empty text');
    return {paragraphs, prev:body.dataset.prev, next:body.dataset.next};
  }
  // All original paragraphs, even poetry and passages without a frame.
  function showPage(page, url, serial, label) {
    const fragment = document.createDocumentFragment();
    const heading = element('div', '', 'pair-chapter');
    heading.append(link(label + ' · ' + chapter(serial) + ' ↗', url));
    fragment.append(heading);
    for (const [id, text] of page.paragraphs) {
      const p = element('p', text, 'pair-p');
      p.dataset.passage = id;
      fragment.append(p);
    }
    const turn = element('nav', '', 'pair-turn');
    if (page.prev) turn.append(link('讀上一篇', page.prev));
    if (page.next) turn.append(link('接讀下一篇', page.next));
    fragment.append(turn);
    rail.replaceChildren(fragment);
    rail.scrollTop = 0;
    activePage = url;
  }
  function highlight(p, refs) {
    const text = p.textContent;
    let start = 0;
    const hits = [];
    for (const {quote} of refs) {
      if (!quote) continue;
      const flat = text.replaceAll('\n', '');
      const startAt = flat.indexOf(quote);
      if (startAt < 0 || flat.lastIndexOf(quote) !== startAt) continue;
      let i = 0, n = 0;
      while (n < startAt) if (text[i++] !== '\n') n++;
      while (text[i] === '\n') i++;
      let end = i;
      while (n < startAt + quote.length) if (text[end++] !== '\n') n++;
      hits.push([i, text.slice(i,end)]);
    }
    if (!hits.length) return;
    p.replaceChildren();
    for (const [i, q] of hits.sort((a,b) => a[0] - b[0] || b[1].length - a[1].length)) {
      if (i < start) continue;
      p.append(text.slice(start,i), element('mark', q));
      start = i + q.length;
    }
    p.append(text.slice(start));
  }
  async function textFor(frame, token, force, refIndex = 0) {
    const picker = editions.find(b => b.dataset.pairEd === edition);
    const refs = frame.sources.filter(r => r.edition === edition);
    const ref = refs[refIndex], serial = ref?.chapter || number;
    const url = picker.dataset.base + serial + '/';
    const label = picker.textContent;
    for (const b of editions) b.setAttribute('aria-pressed', String(b === picker));
    if (activePage !== url) {
      status.textContent = '正在翻到' + label + chapter(serial) + '…';
      rail.replaceChildren();
      activePage = null;
      if (!pages.has(url)) pages.set(url, readPage(url).catch(e => { pages.delete(url); throw e; }));
      const page = await pages.get(url);
      if (token !== revision) return;
      showPage(page, url, serial, label);
    }
    const oldTarget = selected;
    rail.querySelectorAll('.pair-hit').forEach(p => {
      p.classList.remove('pair-hit');
      p.textContent = p.textContent;
    });
    selected = undefined;
    status.replaceChildren();
    if (!ref) {
      status.textContent = name(frame) + ' · 這一版沒有對應段落，可自由讀全回。';
      return;
    }
    const mapped = refs.filter(r => r.chapter === serial);
    const ids = [...new Set(mapped.map(r => r.id))];
    for (const id of ids) {
      const p = find('[data-passage="' + id + '"]');
      if (!p) continue;
      p.classList.add('pair-hit');
      highlight(p, mapped.filter(r => r.id === id));
      if (id === ref.id) selected = p;
    }
    if (!selected) {
      status.textContent = '未找到對應段落，請核對原文。';
      return;
    }
    status.append(link(chapter(serial) + ' · ' + para(ref.id) + ' ↗', ref.href));
    if (relation(ref)) status.append(element('b', relation(ref)));
    if (refs.length > 1) {
      status.append(action('引文 ' + (refIndex + 1) + '／' + refs.length + ' ›', () => {
        following(true);
        textFor(frame, ++revision, true, (refIndex + 1) % refs.length).catch(error);
      }));
    }
    const mark = [...selected.querySelectorAll('mark')].find(m => m.textContent.replaceAll('\n','') === ref.quote);
    // A single long paragraph may span many screens. Move for an unseen
    // quotation, but never return to the paragraph start on every frame.
    const outside = mark && (at(mark) < at(rail) || at(mark) > rail.getBoundingClientRect().bottom - 28);
    if (followOn && (force || selected !== oldTarget || outside)) align(mark || selected);
  }
  function card(frame) {
    const el = element('section', '', 'pair-frame');
    el.dataset.frame = frame.id;
    const other = frame.chapter !== number;
    const a = link((other ? '漫畫' + chapter(frame.chapter) + ' · ' : '') + name(frame) + ' ↗', frame.href);
    const img = new Image();
    img.loading = 'lazy';
    img.decoding = 'async';
    if (frame.width && frame.height) { img.width = frame.width; img.height = frame.height; }
    img.alt = frame.alt;
    img.src = frame.src;
    a.append(img);
    el.append(a);
    for (const row of frame.lines) {
      const line = element('div', '', 'pair-line');
      if (row.speaker) line.append(element('strong', row.speaker));
      line.append(element('span', row.text, row.speaker || row.bubble ? 'pair-bubble' : 'pair-voice'));
      el.append(line);
    }
    const nav = element('div', '', 'pair-refs');
    const refs = frame.sources.filter(here);
    for (const id of new Set(refs.map(r => r.id))) {
      const ref = refs.find(r => r.id === id);
      nav.append(action([relation(ref),para(id)].filter(Boolean).join(' · '), () => {
        const target = document.getElementById(id);
        if (!target) return;
        following(false);
        tagged(target);
        target.scrollIntoView({block:'start',behavior:'instant'});
        comicsFor(target, false, frame);
      }));
    }
    if (!refs.length) nav.append('本版此回無對應段落');
    el.append(nav);
    if (refs[0]?.note) {
      const note = element('details');
      note.append(element('summary','對讀提示'), element('div',refs[0].note));
      el.append(note);
    }
    return el;
  }
  function comicsFor(node, force, preferred) {
    const matched = sources.get(node.id) || [];
    const single = scope === 'paragraph';
    const list = single ? matched : all;
    scopes[1].textContent = '本段 ' + matched.length + ' 格';
    scopes[1].disabled = !matched.length && !single;
    scopes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pairScope === scope)));
    status.textContent = para(node.id) + (matched.length ? ' · 漫畫經過改寫' : ' · 本段沒有對應漫畫');
    const rebuild = !cards.size || rail.dataset.scope !== scope || (single && rail.dataset.anchor !== node.id);
    if (incomplete) status.append(action('重試載入其他回', () => {
      frames = null;
      sources.clear();
      cards.clear();
      following(true);
      sync(node, true);
    }));
    if (rebuild) {
      cards.clear();
      rail.dataset.scope = scope;
      rail.dataset.anchor = node.id;
      const fragment = document.createDocumentFragment();
      let extra = false;
      for (const frame of list) {
        if (!single && !extra && frame.chapter !== number) {
          fragment.append(element('h3','另有其他回的畫格引用本回','pair-chapter'));
          extra = true;
        }
        const panel = card(frame);
        cards.set(key(frame), panel);
        fragment.append(panel);
      }
      if (!list.length) fragment.append(action('讀全回漫畫', () => scopes[0].click()));
      rail.replaceChildren(fragment);
      rail.scrollTop = 0;
    }
    rail.querySelectorAll('.pair-hit').forEach(el => el.classList.remove('pair-hit'));
    for (const frame of matched) cards.get(key(frame))?.classList.add('pair-hit');
    const origin = new URL(location.href).searchParams.get('frame');
    const target = preferred || matched.find(f => f.id === origin) || matched[0];
    if (target && (rebuild && preferred || !preferred && followOn && (force || selected !== cards.get(key(target))))) align(cards.get(key(target)));
    selected = target && cards.get(key(target));
  }
  async function sync(node, force = false) {
    if (pane.hidden || !node || (!force && (!followOn || current === node))) return;
    const token = ++revision;
    tagged(node);
    try {
      if (!frames) {
        status.textContent = '載入對照中…';
        const [own, incoming] = await Promise.all([api.load(work,number), comic ? [] :
          api.forText(work,version,number).catch(() => ({incomplete:true}))]);
        if (token !== revision) return;
        if (!own.length) throw Error('empty comic');
        frames = new Map(own.map(f => [f.id,f]));
        incomplete = incoming.incomplete;
        all = [...own, ...Array.from(incoming).filter(f => f.chapter !== number)];
        for (const frame of all) {
          for (const id of new Set(frame.sources.filter(here).map(r => r.id))) {
            if (!sources.has(id)) sources.set(id, []);
            sources.get(id).push(frame);
          }
        }
      }
      if (comic) await textFor(frames.get(node.dataset.pairId), token, force);
      else comicsFor(node, force);
    } catch { if (token === revision) error(); }
  }
  // Keep a long paragraph at the same screen position through the width change.
  function resize(node, opened) {
    const before = node.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (132 - before.top) / (before.height || 1)));
    document.body.classList.toggle('pair-open', opened);
    pane.hidden = !opened;
    buttons.forEach(b => b.setAttribute('aria-expanded', String(opened)));
    const after = node.getBoundingClientRect();
    window.scrollBy({top:after.top - before.top + fraction * (after.height - before.height), behavior:'instant'});
  }
  function close(returnFocus = true) {
    if (pane.hidden) return;
    ++revision;
    resize(nearest(), false);
    current?.classList.remove('pair-current');
    if (returnFocus) launcher?.focus({preventScroll:true});
  }
  if (reader) {
    const toolbar = document.querySelector('.bk-tools, .reading-tools');
    if (toolbar && buttons[0]) {
      const quick = buttons[0].cloneNode();
      quick.className = 'pair-quick';
      quick.textContent = '漫畫';
      quick.setAttribute('aria-label','對照正在讀的段落與漫畫');
      toolbar.prepend(quick);
      buttons.push(quick);
    }
  }
  for (const button of buttons) {
    button.hidden = false;
    button.onclick = () => {
      launcher = button;
      if (old && !old.hidden) document.getElementById('close-source').click();
      const fromCaption = button.closest('[data-pair-id]');
      const item = fromCaption || nearest();
      if (pane.hidden) resize(item,true);
      following(true);
      if (!comic && at(item) > innerHeight * .55) {
        item.scrollIntoView({behavior:'instant',block:'start'});
      }
      if (comic && (fromCaption || at(item) > innerHeight * .6 || at(item) < 0)) {
        item.scrollIntoView({behavior:'instant',block:'start'});
      }
      sync(item,true);
      find('[data-pair-close]').focus({preventScroll:true});
    };
  }
  function onScroll() {
    if (tick || pane.hidden || !followOn) return;
    tick = requestAnimationFrame(() => { tick = 0; sync(nearest()); });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  reader?.addEventListener('click', e => {
    const p = e.target.closest('p[id^="p-"]');
    if (!pane.hidden && p && !window.getSelection()?.toString()) { following(true); sync(p,true); }
  });
  if (old) new MutationObserver(() => {
    if (!old.hidden) close(false);
  }).observe(old,{attributes:true,attributeFilter:['hidden']});
  for (const b of editions) {
    const n = Number(number);
    if (n > Number(b.dataset.last) || b.dataset.missing.split(',').map(Number).includes(n)) {
      b.disabled = true;
      b.textContent += '缺此回';
    }
    b.onclick = () => {
      const target = followOn ? current : nearest();
      edition = b.dataset.pairEd;
      following(true);
      sync(target, true);
    };
  }
  scopes.forEach(b => b.onclick = () => {
    scope = b.dataset.pairScope;
    const target = followOn ? current : nearest();
    following(true);
    sync(target,true);
  });
  follow.onclick = () => {
    following(!followOn);
    if (followOn) sync(nearest(),true);
  };
  find('[data-pair-top]').onclick = () => { following(false); rail.scrollTop = 0; };
  find('[data-pair-close]').onclick = () => close();
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]')) close();
  });
})();
