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
  const desk = comic && document.getElementById('reader');
  const byFrame = new Map(comic ? Array.from(main, n => [n.dataset.pairId,n]) : []);
  const toggle = find('[data-pair-compare]');
  const pref = 'swanky.comic.parallel-';
  const modeKey = work === 'jinpingmei' ? 'mode' : work + '-mode';
  const bottomEdge = () => innerWidth >= 960 || pane.hidden ? innerHeight : at(pane);
  function preference(key) { try { return localStorage.getItem(pref + key); } catch {} }
  function remember(key, value) { try { localStorage.setItem(pref + key,value); } catch {} }
  let comparing = false, browsing;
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
    railTop = rail.scrollTop;
  }
  let current, launcher, tick, fromPlate, edition = version, revision = 0;
  let frames, all, scope = 'all', activePage, selected, followOn = true, incomplete;
  if (comic && editionFor(preference(modeKey))) edition = preference(modeKey);
  function following(on) {
    followOn = on;
    follow.setAttribute('aria-pressed', String(on));
    follow.textContent = on ? '跟隨閱讀' : '恢復跟隨';
    follow.title = on ? '捲動任一邊，另一邊會跟著移動。點一下暫停。' : '回到目前位置，恢復雙向跟隨';
  }
  // A scroll made by align() belongs to the previous gesture. Remember the
  // computed offset (including browser clamping), not a timeout. The next
  // real scroll in either column takes over, even during a fast direction change.
  let railTop = 0, railJob = 0, movedTo, activeRef, readingSerial, backwards;
  const passageFrames = new Map(), cardFrames = new WeakMap();
  function firstVisible(nodes, line) {
    let best, gap = Infinity;
    for (const node of nodes) {
      const r = node.getBoundingClientRect();
      if (!r.height) continue;
      const d = Math.max(r.top - line, line - r.bottom, 0);
      if (d < gap) { best = node; gap = d; }
      if (!gap || r.top > line) break;
    }
    return best;
  }
  function quoteTop(p, quote) {
    if (!quote) return;
    const text = p.textContent.replaceAll('\n','');
    let pos = text.indexOf(quote);
    if (pos < 0 || pos !== text.lastIndexOf(quote)) return;
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
      const len = node.length - (node.data.match(/\n/g) || []).length;
      if (pos >= len) { pos -= len; continue; }
      let i = 0;
      while (pos > 0) if (node.data[i++] !== '\n') pos--;
      while (node.data[i] === '\n') i++;
      const range = document.createRange();
      range.setStart(node,i);
      range.setEnd(node,i+1);
      return range.getBoundingClientRect().top;
    }
  }
  function frameAt(p, line) {
    const items = passageFrames.get(edition + '/' + p.dataset.passage);
    if (!items?.length) return;
    if (items.length === 1) return items[0];
    // Several scenes can share a very long paragraph. Use only verified,
    // unique quotations for a more precise position within that paragraph.
    const located = items.map(item => [item,quoteTop(p,item.ref.quote)]).filter(([,y]) => y != null);
    if (!located.length) return items.find(it => it.frame.id === current.dataset.pairId) || items[backwards ? items.length - 1 : 0];
    located.sort((a,b) => a[1] - b[1]);
    return (located.findLast(([,y]) => y <= line + 1) || located[0])[0];
  }
  function noFrame(p) {
    if (selected === p && !activeRef) return;
    ++revision;
    activeRef = null;
    selected = p;
    clearHits();
    current?.classList.remove('pair-current');
    const place = pageName(readingSerial) + ' · ' + para(p.dataset.passage);
    status.replaceChildren(link(place + ' ↗',activePage + '#' + p.dataset.passage),
      element('span','本段無對應畫格'));
    if (readingSerial !== number) status.append(action('回本回', () => fromStart()));
    else {
      const refs = frames.get(current.dataset.pairId)?.sources.filter(r => r.edition === edition) || [];
      const later = refs.findIndex(r => r.chapter === number && r.id > p.dataset.passage);
      status.append(action(later < 0 ? '回這格引文' : '下一處引文', () => sync(current,true,undefined,Math.max(0,later))));
    }
  }
  function readAlong(row, line, clicked = false) {
    if (!row || pane.hidden || !followOn || !frames || comparing) return;
    if (comic) {
      const choice = frameAt(row,line);
      if (!choice) return noFrame(row);
      const {frame,ref,index} = choice;
      if (!clicked && activeRef === ref && selected === row) return;
      const node = byFrame.get(frame.id);
      if (!node) return;
      const changed = node !== current || !current.classList.contains('pair-current');
      tagged(node);
      // Announce before measuring. In paged mode the adjacent page can be hidden.
      if (changed || clicked) {
        announce(node);
        node.scrollIntoView({block:'start',behavior:'instant'});
        movedTo = scrollY;
      }
      const token = ++revision;
      textFor(frame,token,false,index,undefined,true).catch(() => { if (token === revision) error(); });
    } else {
      const frame = cardFrames.get(row);
      if (!frame || (!clicked && selected === row)) return;
      const refs = frame.sources.filter(here);
      const ref = refs.find(r => r.id === current.id) || refs[0];
      const node = ref && document.getElementById(ref.id);
      if (!node) {
        selected = row;
        current?.classList.remove('pair-current');
        status.textContent = '這格在本版此回無對應段落';
        return;
      }
      if (node !== current || clicked) {
        tagged(node);
        node.scrollIntoView({block:'start',behavior:'instant'});
        movedTo = scrollY;
      }
      comicsFor(node,false,frame);
    }
  }
  rail.addEventListener('scroll', () => {
    if (railJob || !followOn || pane.hidden || comparing) return;
    railJob = requestAnimationFrame(() => {
      railJob = 0;
      if (Math.abs(rail.scrollTop - railTop) < .5) return;
      backwards = rail.scrollTop < railTop;
      railTop = rail.scrollTop;
      const line = at(rail) + Math.min(82,rail.clientHeight * .24);
      const nodes = rail.querySelectorAll(comic ? '.pair-p' : '.pair-frame,.pair-plate');
      readAlong(firstVisible(nodes,line),line);
    });
  },{passive:true});
  rail.addEventListener('click', e => {
    if (e.target.closest('button,a,summary') || window.getSelection()?.toString()) return;
    const p = e.target.closest('.pair-p,.pair-frame,.pair-plate');
    if (p) readAlong(p,e.clientY,true);
  });
  // Use only the local template. Fetched chapter markup stays inert.
  const glyph = document.getElementById('pair-text-glyph')?.content;
  const token = glyph?.textContent.trim();
  function restoreGlyph(p) {
    if (!token || !p.textContent.includes(token)) return;
    for (const child of Array.from(p.childNodes)) {
      if (child.nodeType !== Node.TEXT_NODE || !child.data.includes(token)) continue;
      const at = child.data.indexOf(token);
      child.replaceWith(child.data.slice(0, at), glyph.cloneNode(true), child.data.slice(at + token.length));
    }
  }
  function clearHits() {
    rail.querySelectorAll('.pair-hit').forEach(p => {
      p.classList.remove('pair-hit');
      if (p.querySelector('mark')) {
        p.textContent = p.textContent;
        restoreGlyph(p);
      }
    });
  }
  function nearest() {
    if (desk && byFrame.has(desk.dataset.currentFrame)) return byFrame.get(desk.dataset.currentFrame);
    if (reader?.hasAttribute('data-peek')) {
      const origin = document.getElementById(location.hash.slice(1));
      if (origin && reader.contains(origin) && origin.matches('p[id^="p-"]')) return origin;
    }
    return firstVisible(main, bottomEdge() * .38) || main[0];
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
    rail.replaceChildren(action('重新載入', () => sync(current, true, browsing)));
    if (comic) {
      const picker = editionFor(edition);
      rail.append(link('到小說頁 ↗',picker.dataset.base + (browsing || number) + '/'));
      const local = current.querySelector('.collate');
      if (local) {
        const native = local.cloneNode(true);
        native.className = 'pair-comparison';
        rail.append(native);
      }
    }
  }
  // Extract plain text only. Keep the chapter's line breaks, annotations and
  // paragraph order without importing its scripts, links, layout or duplicate IDs.
  async function readPage(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error('text');
    const t = document.createElement('template');
    t.innerHTML = await response.text();
    const body = t.content.querySelector('#chapter-body');
    body.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
    const paragraphs = new Map(), entries = [];
    for (const el of body.querySelectorAll('p[id^="p-"],.bk-ann,details')) {
      if (el.matches('p[id^="p-"]')) {
        paragraphs.set(el.id, el.textContent);
        entries.push({id:el.id, text:el.textContent});
      } else if (!el.parentElement.closest('.bk-ann,details') && !el.querySelector('p[id^="p-"]')) {
        const label = el.querySelector('summary')?.textContent || el.getAttribute('aria-label') || '批語';
        const lines = [...el.querySelectorAll('li')].map(item => Array.from(item.children, n => n.textContent.trim()).join('　') || item.textContent.trim());
        if (!lines.length) lines.push(el.querySelector('div')?.textContent || el.textContent);
        entries.push({label, lines});
      }
    }
    if (!paragraphs.size) throw Error('empty text');
    const words = Array.from(t.content.querySelectorAll('.jpm-words-item'), item =>
      [item.querySelector('dt').textContent.trim(),item.querySelector('dd').textContent.trim()]);
    const resolve = href => href && new URL(href,response.url).href;
    return {paragraphs, entries, words, prev:resolve(body.dataset.prev), next:resolve(body.dataset.next)};
  }
  function pageAt(url) {
    if (!pages.has(url)) pages.set(url, readPage(url).catch(e => { pages.delete(url); throw e; }));
    return pages.get(url);
  }
  function details(label, lines) {
    const box = element('details', '', 'pair-note');
    box.append(element('summary', label));
    for (const line of lines) box.append(element('div', line));
    return box;
  }
  const pageName = n => n === '000' ? '卷首序' : chapter(n);
  function editionFor(ed) { return editions.find(b => b.dataset.pairEd === ed); }
  function showPage(page, url, serial, label) {
    const fragment = document.createDocumentFragment();
    const heading = element('div', '', 'pair-chapter');
    heading.append(link(label + ' · ' + pageName(serial) + ' ↗', url));
    if (work === 'jinpingmei' && serial !== '000') heading.append(action('讀卷首序', () => fromStart('000')));
    fragment.append(heading);
    for (const entry of page.entries) {
      if (!entry.id) {
        const note = details(entry.label, entry.lines);
        note.dataset.pairNote = '';
        fragment.append(note);
        continue;
      }
      const p = element('p', entry.text, 'pair-p');
      p.dataset.passage = entry.id;
      restoreGlyph(p);
      fragment.append(p);
    }
    const turn = element('nav', '', 'pair-turn');
    if (page.prev) turn.append(link('到小說讀上一篇 ↗', page.prev));
    if (page.next) turn.append(link('到小說讀下一篇 ↗', page.next));
    fragment.append(turn);
    rail.replaceChildren(fragment);
    railTop = rail.scrollTop = 0;
    activePage = url;
    readingSerial = serial;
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
    if (!hits.length) return restoreGlyph(p);
    p.replaceChildren();
    for (const [i, q] of hits.sort((a,b) => a[0] - b[0] || b[1].length - a[1].length)) {
      if (i < start) continue;
      p.append(text.slice(start,i), element('mark', q));
      start = i + q.length;
    }
    p.append(text.slice(start));
    restoreGlyph(p);
  }
  function setMode(compare) {
    comparing = compare;
    toggle.setAttribute('aria-pressed', String(compare));
    find('.pair-rail strong').textContent = compare ? '這格的出處' : '全回原文';
    for (const b of editions) b.setAttribute('aria-pressed', String(!compare && b.dataset.pairEd === edition));
  }
  function copyButton(frame) {
    const button = action('複製兩版出處', async () => {
      const title = work === 'jinpingmei' ? '《金瓶梅詞話漫畫》' : '《紅樓夢漫畫》';
      const lines = [title + chapter(number) + name(frame) + '（' + frame.id + '）', frame.href];
      for (const r of frame.sources) {
        lines.push([editionFor(r.edition).dataset.label, relation(r), chapter(r.chapter), para(r.id), r.href].filter(Boolean).join(' '));
      }
      lines.push('段號依本站各版原文分別計算。漫畫對白經過改寫，引用時請核對原文。');
      const text = lines.join('\n');
      find('.pair-manual')?.remove();
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = '已複製出處';
        setTimeout(() => { button.textContent = '複製兩版出處'; }, 2400);
      } catch {
        if (!button.isConnected) return;
        const field = element('textarea', '', 'pair-manual');
        field.readOnly = true;
        field.setAttribute('aria-label','選取出處，手動複製');
        field.value = text;
        rail.prepend(field);
        railTop = rail.scrollTop = 0;
        field.select();
        button.textContent = '請手動複製';
      }
    });
    button.id = 'copy-sources';
    return button;
  }
  function excerpt(section, ref, text) {
    const p = element('p', '', 'pair-excerpt');
    section.append(p);
    const quote = ref.quote || '', lead = ref.lead || '';
    const flat = text.replaceAll('\n','');
    const start = quote ? flat.indexOf(quote) : -1;
    // Leave uncertain passages intact. Never infer an excerpt from a keyword.
    if (text.length <= 220 || start < 0 || flat.lastIndexOf(quote) !== start) {
      p.textContent = text;
      highlight(p,[ref]);
      return;
    }
    const before = Array.from(flat.slice(0,start));
    const after = Array.from(flat.slice(start + quote.length));
    const prefix = before.length > 54 ? '…' : '';
    const short = prefix + before.slice(-54).join('') + quote + after.slice(0,64).join('') + (after.length > 64 ? '…' : '');
    const intro = lead && flat.includes(lead) && !short.includes(lead) && flat.indexOf(lead) < start ? lead + '…' : '';
    const expand = action('展開全段', () => draw(expand.getAttribute('aria-expanded') !== 'true'));
    function draw(full) {
      p.textContent = full ? text : intro + short;
      highlight(p,[ref]);
      expand.textContent = full ? '收回摘句' : '展開全段';
      expand.setAttribute('aria-expanded',String(full));
    }
    draw(false);
    section.append(expand);
  }
  async function compareFor(frame, token) {
    activePage = null;
    selected = null;
    status.textContent = '正在核對兩版原文…';
    rail.replaceChildren();
    const box = element('div','','pair-comparison');
    const terms = new Map();
    const passages = await Promise.all(frame.sources.map(ref =>
      pageAt(editionFor(ref.edition).dataset.base + ref.chapter + '/')));
    if (token !== revision) return;
    for (const button of editions) {
      const section = element('section');
      section.append(element('h3',button.dataset.label));
      const refs = frame.sources.filter(r => r.edition === button.dataset.pairEd);
      if (!refs.length) section.append(element('p',button.disabled ? '此版缺這一回。' : '這格在此版沒有對應段落。'));
      for (const r of refs) {
        const page = passages[frame.sources.indexOf(r)], text = page.paragraphs.get(r.id);
        section.append(link([relation(r),chapter(r.chapter),para(r.id)].filter(Boolean).join(' · ') + ' ↗',r.href));
        if (!text) { section.append(element('p','未找到對應段落，請核對原文。')); continue; }
        excerpt(section,r,text);
        for (const [term,definition] of page.words) if (text.includes(term)) terms.set(term,definition);
      }
      box.append(section);
    }
    const notes = [...new Set(frame.sources.map(r => r.note).filter(Boolean))];
    if (notes.length) box.append(details('對讀提示',notes));
    for (const term of document.querySelectorAll('#glossary dt')) {
      const word = term.textContent;
      if (box.textContent.includes(word) || frame.lines.some(line => line.text.includes(word))) {
        terms.set(word,term.nextElementSibling.textContent);
      }
    }
    if (terms.size) box.append(details('字詞解釋（' + terms.size + '）',Array.from(terms,([term,def]) => term + '　' + def)));
    const reading = document.querySelector('[data-reading-frame="' + frame.id + '"]');
    if (reading) box.append(link(reading.textContent,reading.href));
    status.replaceChildren(element('span',name(frame) + ' · 僅列這格引文'),copyButton(frame));
    rail.replaceChildren(box);
    railTop = rail.scrollTop = 0;
  }
  function fromStart(serial = number) {
    setMode(false);
    if (activePage === editionFor(edition).dataset.base + serial + '/') railTop = rail.scrollTop = 0;
    sync(current || nearest(), true, serial);
  }
  async function textFor(frame, token, force, refIndex = 0, start, fromRail = false) {
    const picker = editions.find(b => b.dataset.pairEd === edition);
    const refs = frame.sources.filter(r => r.edition === edition);
    const ref = refs[refIndex], serial = start || ref?.chapter || number;
    const url = picker.dataset.base + serial + '/';
    const label = picker.dataset.label;
    for (const b of editions) b.setAttribute('aria-pressed', String(b === picker));
    if (activePage !== url) {
      status.textContent = '正在翻到' + label + chapter(serial) + '…';
      rail.replaceChildren();
      activePage = null;
      const page = await pageAt(url);
      if (token !== revision) return;
      showPage(page, url, serial, label);
    }
    if (start) {
      activeRef = null;
      railTop = rail.scrollTop = 0;
      if (serial === '000' || ref && ref.chapter !== serial) {
        status.replaceChildren(element('span',label + ' · ' + pageName(serial)),
          action('回到這格引文', () => { following(true); sync(nearest(),true); }));
        return;
      }
    }
    const oldTarget = selected;
    activeRef = ref;
    clearHits();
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
    const other = serial !== number;
    status.append(link((other ? '引自' : '') + chapter(serial) + ' · ' + para(ref.id) + ' ↗', ref.href));
    if (other) status.append(action('回本回', () => fromStart()));
    const choices = passageFrames.get(edition + '/' + ref.id) || [];
    const unique = [...new Map(choices.map(it => [it.frame.id,it])).values()];
    if (unique.length > 1) {
      const index = unique.findIndex(it => it.frame === frame);
      const step = action('本段 ' + (index+1) + '／' + unique.length + ' 格 ›', () => {
        const next = unique[(index+1) % unique.length];
        const node = byFrame.get(next.frame.id);
        following(true);
        announce(node);
        node.scrollIntoView({block:'start',behavior:'instant'});
        sync(node,true,undefined,next.index);
      });
      step.title = '看本段下一格';
      status.append(step);
    }
    if (refs.length === 1 && unique.length === 1 && !other) {
      const copy = copyButton(frame);
      copy.removeAttribute('id');
      status.append(copy);
    }
    if (relation(ref)) status.append(element('b', relation(ref)));
    if (refs.length > 1) {
      status.append(action('引文 ' + (refIndex + 1) + '／' + refs.length + ' ›', () => {
        following(true);
        sync(current, true, undefined, (refIndex + 1) % refs.length);
      }));
    }
    const mark = [...selected.querySelectorAll('mark')].find(m => m.textContent.replaceAll('\n','') === ref.quote);
    // A single long paragraph may span many screens. Move for an unseen
    // quotation, but never return to the paragraph start on every frame.
    const outside = mark && (at(mark) < at(rail) || at(mark) > rail.getBoundingClientRect().bottom - 28);
    if (!fromRail && !start && followOn && (force || selected !== oldTarget || outside)) align(mark || selected);
    if (fromRail) railTop = rail.scrollTop;
  }
  // Merge dedicated illustrations into the filmstrip without changing formal
  // frame order or counting an illustration as a comic frame.
  function interleave(own, plates) {
    const slots = new Map();
    for (const plate of plates) {
      let i = plate.after ? own.findIndex(f => f.id === plate.after) + 1 : -1;
      if (i <= 0) i = own.findIndex(f => f.sources.some(r => here(r) && r.id >= plate.id));
      if (i < 0) i = own.length;
      if (!slots.has(i)) slots.set(i,[]);
      slots.get(i).push({...plate, plate:true, chapter:number, lines:[],
        sources:[{id:plate.id, edition:version, chapter:number}]});
    }
    return own.flatMap((frame,i) => [...(slots.get(i) || []),frame]).concat(slots.get(own.length) || []);
  }
  function card(frame) {
    const el = element('section', '', frame.plate ? 'pair-plate' : 'pair-frame');
    if (frame.plate) el.dataset.plate = frame.id;
    else el.dataset.frame = frame.id;
    const other = frame.chapter !== number;
    const a = frame.plate ? link((frame.supplement ? '補畫' : '插圖') + ' · ' + frame.title + ' ↗', frame.src)
      : link((other ? '漫畫' + chapter(frame.chapter) + ' · ' : '') + name(frame) + ' ↗', frame.href);
    const img = new Image();
    img.loading = 'lazy';
    img.decoding = 'async';
    if (frame.width && frame.height) { img.width = frame.width; img.height = frame.height; }
    img.alt = frame.alt;
    if (frame.plate) img.style.aspectRatio = '3 / 2';
    img.addEventListener('error', () => {
      if (el.querySelector('[data-retry-image]')) return;
      const retry = action('圖片載入失敗，重試', () => { retry.remove(); img.src = frame.src; });
      retry.dataset.retryImage = '';
      el.append(retry);
    });
    img.src = frame.src;
    a.append(img);
    el.append(a);
    if (frame.plate) el.append(element('div',frame.caption,'pair-line'));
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
        tagged(target);
        target.scrollIntoView({block:'start',behavior:'instant'});
        movedTo = scrollY;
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
    const illustrations = matched.filter(f => f.plate).length;
    const count = matched.length - illustrations;
    const label = [count && count + ' 格', illustrations && illustrations + ' 幅插圖'].filter(Boolean);
    scopes[1].textContent = '本段 ' + (label.join(' · ') || '無圖');
    scopes[1].disabled = !matched.length && !single;
    scopes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pairScope === scope)));
    status.textContent = para(node.id) + (count ? ' · 漫畫經過改寫' : illustrations ? ' · 本段有插圖' : ' · 本段沒有對應漫畫');
    const rebuild = !cards.size || rail.dataset.scope !== scope || (single && rail.dataset.anchor !== node.id);
    if (incomplete) status.append(action('部分圖未載入，重試', () => {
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
        cardFrames.set(panel,frame);
        fragment.append(panel);
      }
      if (!list.length) fragment.append(action('讀全回漫畫', () => scopes[0].click()));
      rail.replaceChildren(fragment);
      railTop = rail.scrollTop = 0;
    }
    rail.querySelectorAll('.pair-hit').forEach(el => el.classList.remove('pair-hit'));
    for (const frame of matched) cards.get(key(frame))?.classList.add('pair-hit');
    const origin = fromPlate || new URL(location.href).searchParams.get('frame');
    fromPlate = null;
    const target = preferred || matched.find(f => f.id === origin) || matched[0];
    if (target && (rebuild && preferred || !preferred && followOn && (force || selected !== cards.get(key(target))))) align(cards.get(key(target)));
    selected = target && cards.get(key(target));
  }
  async function sync(node, force = false, start, refIndex) {
    if (pane.hidden || !node || (!force && (!followOn || current === node))) return;
    const token = ++revision;
    browsing = start;
    tagged(node);
    try {
      if (!frames) {
        status.textContent = '載入對照中…';
        const recover = () => Object.assign([], {incomplete:true});
        const [own, plates, incoming] = await Promise.all([
          api.load(work,number).catch(recover),
          comic ? [] : api.plates(work,version,number).catch(recover),
          comic ? [] : api.forText(work,version,number).catch(recover)
        ]);
        if (token !== revision) return;
        const local = own.length ? own : incoming.filter(f => f.chapter === number);
        all = [...interleave(local,plates), ...incoming.filter(f => f.chapter !== number)];
        if (!all.length) throw Error('empty comic');
        frames = new Map(local.map(f => [f.id,f]));
        incomplete = own.incomplete || plates.incomplete || incoming.incomplete;
        for (const frame of all) {
          if (comic) {
            const order = new Map();
            for (const ref of frame.sources) {
              const index = order.get(ref.edition) || 0;
              order.set(ref.edition,index+1);
              const anchor = ref.edition + '/' + ref.id;
              if (!passageFrames.has(anchor)) passageFrames.set(anchor,[]);
              passageFrames.get(anchor).push({frame,ref,index});
            }
            continue;
          }
          for (const id of new Set(frame.sources.filter(here).map(r => r.id))) {
            if (!sources.has(id)) sources.set(id, []);
            sources.get(id).push(frame);
          }
        }
      }
      if (comic && comparing) await compareFor(frames.get(node.dataset.pairId),token);
      else if (comic) await textFor(frames.get(node.dataset.pairId), token, force, refIndex, start);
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
    if (before.top < 140 && before.bottom > 0) {
      window.scrollBy({top:after.top - before.top + fraction * (after.height - before.height), behavior:'instant'});
    }
  }
  function close(returnFocus = true) {
    if (pane.hidden) return;
    ++revision;
    resize(nearest(), false);
    if (comic) remember('open',false);
    document.dispatchEvent(new CustomEvent('pair:close', {
      detail: {paragraph: current, frame: selected?.dataset.frame}
    }));
    current?.classList.remove('pair-current');
    if (returnFocus) (launcher?.offsetWidth ? launcher : buttons[0])?.focus({preventScroll:true});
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
  function announce(node) {
    if (desk) document.dispatchEvent(new CustomEvent('pair:select', {detail:{id:node.dataset.pairId, edition}}));
  }
  function open(button, restore = false) {
    const dialog = button.closest('dialog');
    launcher = dialog ? document.activeElement : button;
    if (dialog?.open) {
      dialog.close();
      launcher = document.activeElement;
    }
    const caption = button.closest('[data-pair-id]');
    let item = caption || nearest();
    if (pane.hidden) {
      document.body.classList.remove('pair-large');
      size.setAttribute('aria-pressed','false');
      size.textContent = '放大';
      // Inline readers may hand off the exact picture in view before hiding it.
      const detail = {};
      document.dispatchEvent(new CustomEvent('pair:open', {detail}));
      if (!comic && detail.paragraph && reader.contains(detail.paragraph)) {
        item = detail.paragraph;
        fromPlate = detail.frame;
      }
      resize(item,true);
      if (fromPlate) movedTo = scrollY;
      if (comic && !restore) remember('open',true);
    }
    following(true);
    if (comic) {
      setMode(false);
      if (!restore) {
        announce(item);
        const bottom = bottomEdge();
        const end = item.getBoundingClientRect().bottom;
        // 手機直式讀紅樓夢時，先對齊畫面，避免為了顯示收藏按鈕而遮住人物。
        const showArt = work === 'honglou' && innerWidth < 960 && innerWidth <= innerHeight &&
          !document.body.classList.contains('pair-large');
        if (caption && !showArt && end - at(item) > bottom - 70) {
          window.scrollBy({top:end - bottom + 12,behavior:'instant'});
        } else if (caption || end <= 55 || at(item) > bottom * .65) {
          item.scrollIntoView({behavior:'instant',block:'start'});
        }
      }
    } else if (at(item) > innerHeight * .55) {
      item.scrollIntoView({behavior:'instant',block:'start'});
    }
    sync(item,true);
    if (!restore) find('[data-pair-close]').focus({preventScroll:true});
  }
  for (const button of buttons) {
    button.hidden = false;
    button.onclick = () => open(button);
    const fallback = button.closest('.under')?.querySelector('details');
    if (fallback) fallback.hidden = true;
  }
  document.querySelectorAll('[data-pair-fallback]').forEach(el => { el.hidden = true; });
  function onScroll() {
    if (tick || pane.hidden || !followOn) return;
    tick = requestAnimationFrame(() => {
      tick = 0;
      if (!comic && movedTo === scrollY) return;
      movedTo = undefined;
      sync(nearest());
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  document.addEventListener('comic:frame', onScroll);
  reader?.addEventListener('click', e => {
    const p = e.target.closest('p[id^="p-"]');
    if (!pane.hidden && p && !window.getSelection()?.toString()) { following(true); sync(p,true); }
  });
  for (const b of editions) {
    b.dataset.label = b.textContent;
    const n = Number(number);
    if (n > Number(b.dataset.last) || b.dataset.missing.split(',').map(Number).includes(n)) {
      b.disabled = true;
      b.textContent += '（缺此回）';
    }
    b.onclick = () => {
      const target = followOn ? current : nearest();
      edition = b.dataset.pairEd;
      remember(modeKey,edition);
      setMode(false);
      announce(target);
      if (browsing === '000') return fromStart('000');
      following(true);
      sync(target, true);
    };
  }
  if (toggle) toggle.onclick = () => {
    const target = followOn ? current : nearest();
    setMode(true);
    following(true);
    sync(target,true);
  };
  scopes.forEach(b => b.onclick = () => {
    scope = b.dataset.pairScope;
    const target = followOn ? current : nearest();
    following(true);
    sync(target,true);
  });
  const inline = find('[data-pair-inline]'), illustrate = document.getElementById('illustrate');
  if (inline && illustrate) {
    const enable = () => { inline.hidden = illustrate.hidden; };
    new MutationObserver(enable).observe(illustrate,{attributes:true,attributeFilter:['hidden']});
    enable();
    inline.onclick = () => {
      illustrate.click();
      (illustrate.offsetWidth ? illustrate : document.getElementById('reader-options'))?.focus({preventScroll:true});
    };
    document.addEventListener('pair:read-inline', () => close(false));
  }
  follow.onclick = () => {
    following(!followOn);
    if (followOn) sync(nearest(),true);
  };
  find('[data-pair-top]').onclick = () => {
    if (comic) return fromStart();
    if (scope !== 'all') scopes[0].click();
    railTop = rail.scrollTop = 0;
  };
  const size = find('[data-pair-size]');
  size.onclick = () => {
    const bigger = document.body.classList.toggle('pair-large');
    size.setAttribute('aria-pressed',String(bigger));
    size.textContent = bigger ? '縮小' : '放大';
  };
  find('[data-pair-close]').onclick = () => close();
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') close();
    if (!comic || e.altKey || e.metaKey || e.ctrlKey || e.repeat ||
        e.target.closest('input,select,textarea,[contenteditable]')) return;
    if (e.key.toLowerCase() === 'o') {
      e.preventDefault();
      if (pane.hidden) open(buttons[0]);
      else close();
    }
  });
  if (comic) {
    if (editionFor(edition)?.disabled) edition = version;
    const saved = preference('open');
    if (saved === 'true' || (saved == null && innerWidth >= 1100)) open(buttons[0],true);
  }
})();
