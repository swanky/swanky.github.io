'use strict';
// The library, saved panels and the magnifier all use the original frame IDs.
// Selectors and progress show reading order instead, including inserted frames.
window.initHonglouReader = function ({panels, number, base, read, store}) {
  const byId = id => document.getElementById(id);
  const reader = byId('reader'), comic = byId('comic'), width = byId('reading-width'), dark = byId('dark');
  const chapter = byId('chapter'), page = byId('page'), progress = byId('chapter-progress');
  const breaks = byId('breaks'), back = byId('backread'), last = panels.length - 1;
  const scenes = [...comic.querySelectorAll('.scene')];
  const previous = document.querySelector('.chapter-end [rel="prev"]');
  const next = document.querySelector('.chapter-end [rel="next"]');
  const indexes = new Map(panels.map((p, i) => [p.dataset.pairId, i]));
  const chapterKey = 'chapter.' + number;
  function preference(name, fallback) {
    try { return localStorage.getItem('swanky.comic.' + name) ?? fallback } catch { return fallback }
  }
  function remember(name, value) {
    if (name.startsWith('finished.')) return store(name, value);
    try { localStorage.setItem('swanky.comic.' + name, value); return true } catch { return false }
  }
  function anchor() {
    if (location.hash === '#last-page') return last;
    if (location.hash === '#comic') return 0;
    return indexes.get(location.hash.match(/^#(?:frame|scene)-(\d+[a-z]?)$/)?.[1]);
  }
  const [recent, frame] = (read('last') || '').split('/');
  const saved = indexes.get(read(chapterKey) || (recent === number ? frame : null));
  const initial = anchor() ?? (!location.hash ? saved : undefined);
  let at = initial ?? 0, paged = preference('paged') === 'true', pinned = !!initial || !!location.hash;
  let edition = preference('parallel-honglou-mode');
  let current, raf = 0;
  function setDark(on) {
    document.documentElement.classList.toggle('dark', on);
    dark.setAttribute('aria-pressed', String(on));
  }
  setDark(preference('dark', String(matchMedia('(prefers-color-scheme: dark)').matches)) === 'true');
  dark.onclick = () => {
    const on = !document.documentElement.classList.contains('dark');
    setDark(on); remember('dark', on);
  };
  if (['compact','wide'].includes(preference('width'))) width.value = preference('width');
  comic.dataset.width = width.value;
  comic.classList.toggle('large', preference('large') === 'true');
  byId('large').setAttribute('aria-pressed', String(comic.classList.contains('large')));
  const line = window.comicReadingLine;
  function keepPosition(change) {
    const panel = panels[at], before = panel.getBoundingClientRect(), mark = line();
    change();
    if (before.top >= mark || before.bottom <= 0) return;
    const after = panel.getBoundingClientRect();
    window.scrollBy({top:after.top + (mark - before.top) * after.height / before.height - mark,behavior:'instant'});
  }
  width.onchange = () => {
    keepPosition(() => { comic.dataset.width = width.value });
    remember('width', width.value);
  };
  byId('large').onclick = () => keepPosition(() => {
    const on = comic.classList.toggle('large');
    byId('large').setAttribute('aria-pressed', String(on));
    remember('large', on);
  });
  breaks.checked = preference('breaks','true') === 'true';
  breaks.onchange = () => { remember('breaks', breaks.checked); controls() };
  byId('stop-breaks').onclick = () => { breaks.checked = false; breaks.onchange() };
  chapter.value = String(Number(number));
  chapter.onchange = () => { location.href = base + chapter.value.padStart(3, '0') + '/' };
  panels.forEach((_, i) => page.add(new Option('第 ' + (i + 1) + ' 格', String(i + 1))));
  page.onchange = () => go(Number(page.value) - 1);
  progress.max = panels.length;
  function controls() {
    const end = !paged || at === last;
    const label = '第 ' + (at + 1) + ' 格，共 ' + panels.length + ' 格';
    progress.value = at + 1;
    progress.setAttribute('aria-valuetext', label);
    page.value = String(at + 1);
    document.querySelectorAll('.position').forEach(el => { el.textContent = (at + 1) + '／' + panels.length + ' 格' });
    document.querySelectorAll('[data-prev]').forEach(b => {
      b.disabled = !at && !previous;
      b.textContent = !at && previous ? '上回末格' : '上一格';
    });
    document.querySelectorAll('[data-next]').forEach(b => {
      b.disabled = at === last && !next;
      b.textContent = at === last && next ? '下回首格' : '下一格';
    });
    document.querySelectorAll('#end,.closing').forEach(el => { el.hidden = !end });
    byId('pause-note').hidden = !end || !breaks.checked;
  }
  function display() {
    comic.classList.toggle('paged', paged);
    width.parentElement.hidden = paged;
    byId('scroll-mode').setAttribute('aria-pressed', String(!paged));
    byId('page-mode').setAttribute('aria-pressed', String(paged));
    document.querySelectorAll('[data-pager],#bottom').forEach(el => { el.hidden = !paged });
    panels.forEach((panel, i) => { panel.hidden = paged && i !== at });
    scenes.forEach(el => { el.hidden = paged && el.nextElementSibling !== panels[at] });
  }
  function updateSource() {
    const panel = panels[at];
    const early = edition === 'gengchen-78' && panel.querySelector('.collate a[href*="/gengchen-78/"]');
    byId('header-source').href = (early || panel.querySelector('.collate a'))?.href || reader.dataset.source;
  }
  function record(link) {
    const panel = panels[at], id = panel.dataset.pairId;
    controls();
    if (link && location.hash !== '#' + panel.id) {
      try { history.replaceState(history.state, '', '#' + panel.id) } catch {}
    }
    if (panel === current) return;
    current = panel;
    reader.dataset.currentFrame = id;
    updateSource();
    store('last', number + '/' + id);
    store(chapterKey, id);
    document.dispatchEvent(new CustomEvent('comic:frame', {detail:{id}}));
  }
  function align() {
    if (paged) {
      byId('turn-top').scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    const scene = panels[at].previousElementSibling;
    const target = location.hash === '#comic' ? comic :
      scene?.matches('.scene') && location.hash === '#' + scene.id ? scene : panels[at];
    target.scrollIntoView({block:'start', behavior:'instant'});
  }
  function go(index, scroll = true, link = true) {
    if (index < 0) { if (previous) location.href = previous.href + '#last-page'; return }
    if (index > last) { if (next) location.href = next.href + '#comic'; return }
    pinned = true;
    at = index;
    back.hidden = true;
    if (paged || comic.classList.contains('paged')) display();
    record(link);
    if (scroll) align();
    byId('status').textContent = progress.getAttribute('aria-valuetext');
  }
  function mode(on) {
    if (paged === on) return;
    paged = on;
    remember('paged', on);
    go(at);
  }
  byId('scroll-mode').onclick = () => mode(false);
  byId('page-mode').onclick = () => mode(true);
  function jumpToContents() {
    pinned = true;
    byId('options').open = true;
    back.hidden = false;
    chapter.focus({preventScroll:true});
    byId('tools').scrollIntoView({block:'start',behavior:'instant'});
  }
  byId('returntop').onclick = jumpToContents;
  back.onclick = () => { go(at); panels[at].querySelector('.art').focus({preventScroll:true}) };
  byId('preferences').querySelector('[data-close]').onclick = () => byId('preferences').close();
  function resume() { pinned = false }
  window.initComicTools({byId, preference, remember, jumpToContents, requestedChapter:Number(number),
    resume, isPaged:() => paged, turn:(delta,align) => go(at + delta,align)});
  function track() {
    raf = 0;
    if (pinned || paged) return;
    const mark = line();
    let best = 0, gap = Infinity;
    for (const [i, panel] of panels.entries()) {
      const rect = panel.getBoundingClientRect();
      const distance = Math.max(rect.top - mark, mark - rect.bottom, 0);
      if (distance < gap) { best = i; gap = distance }
      if (!gap || rect.top > mark) break;
    }
    if (best === at) return;
    at = best;
    record(/^#(?:frame-|scene-|last-page|comic$)/.test(location.hash));
  }
  window.addEventListener('scroll', () => {
    if (!paged && !pinned && !raf) raf = requestAnimationFrame(track);
  }, {passive:true});
  for (const type of ['wheel','touchmove','pointerdown']) {
    window.addEventListener(type, e => {
      if (type === 'pointerdown' && e.clientX < document.documentElement.clientWidth) return;
      if (!e.target.closest?.('dialog,#book-pair')) resume();
    }, {passive:true});
  }
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing ||
        e.target.closest('dialog,select,input,textarea,summary,[contenteditable],.pair-body')) return;
    if (['ArrowDown','ArrowUp','PageUp','PageDown','Home','End',' '].includes(e.key)) resume();
    if (!paged || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    go(at + (e.key === 'ArrowLeft' ? -1 : 1));
  });
  window.addEventListener('hashchange', () => {
    const index = anchor();
    if (index != null) go(index, true, false);
  });
  document.addEventListener('pair:select', e => {
    const index = indexes.get(e.detail?.id);
    if (index == null) return;
    edition = e.detail.edition;
    if (index === at) updateSource();
    else go(index, false);
  });
  byId('tools').hidden = false;
  display();
  record(false);
  if (!location.hash && saved > 0) byId('resume').textContent = '接續上次閱讀';
  if (initial != null && (at > 0 || location.hash)) {
    align();
    window.addEventListener('pageshow', e => {
      if (!e.persisted && pinned && initial === at && back.hidden) align();
    }, {once:true});
  }
  return { go };
};
