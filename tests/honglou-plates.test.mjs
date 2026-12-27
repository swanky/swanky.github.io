import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(file, 'utf8');
const source = read('assets/js/honglou-plates.js');
const loaded = () => new Promise(resolve => setImmediate(resolve));

function element(tag) {
  return {
    tag, children: [], dataset: {}, isConnected: true,
    setAttribute(key, value) { this[key] = value; },
    append(...nodes) { this.children.push(...nodes); },
    replaceChildren(...nodes) { this.children = nodes; },
    get firstChild() { return this.children[0]; },
    before(node) { this.children.push(node); },
    remove() { this.isConnected = false; },
    querySelector() { return null; },
    focus() {}, scrollIntoView() {},
    getBoundingClientRect() { return {top: 200, bottom: 480}; }
  };
}

function open(number, version, paragraphs, forText, search = '') {
  const document = new EventTarget();
  const toggle = element('button'), status = element('small');
  const nodes = {
    'chapter-body': {...element('article'), querySelectorAll: () => paragraphs},
    'book-pair': {hidden: true, dataset: {work: 'honglou', number, version}},
    'plate-status': status, illustrate: toggle
  };
  const location = new URL('https://example.org/honglou/text/' + number + '/' + search);
  const history = {replaceState(state, title, url) { location.href = url.href; }};
  const localStorage = {getItem() { return null; }, setItem() {}};
  Object.assign(document, {
    body: element('body'), getElementById: id => nodes[id], createElement: element, querySelector: () => null
  });
  const window = {BookComicData: {forText}};
  const emit = name => document.dispatchEvent(new Event(name));
  const follow = (p, quote, props = {}) => {
    document.closest = () => ({hash: '#' + p.id, dataset: {quote}});
    document.dispatchEvent(Object.assign(new Event('click'), props));
  };
  document.addEventListener('pair:read-inline', () => emit('pair:close'));
  runInNewContext(source, {document, window, URL, location, history, localStorage, CustomEvent: Event});
  return {toggle, emit, location, status, follow};
}

const versions = [['main', 'wikisource-120'], ['early', 'gengchen-78']];
const paragraph = id => ({...element('p'), id});

test('逐段讀只在有畫格的紅樓夢小說頁載入，先備妥資料與逐段讀，再綁定對照欄', () => {
  const template = read('_includes/book/parallel.html');
  assert.equal(template.match(/honglou-plates\.js/g)?.length, 1);
  assert.match(template, /if pair_book\.id == 'honglou' and comic_story\.frames and include\.comic != true -%\}\s*<script defer [^<]*honglou-plates\.js[^<]*<\/script>\s*\{%- endif -%\}/);
  assert.match(template, /book-comic-data\.js[\s\S]+honglou-plates\.js[\s\S]+book-parallel\.js/);
});

test('導讀線索切到本版同段的那一格，慢載、引文重複、另開分頁均不誤換圖', async () => {
  const p = paragraph('p-011-0024'), q = paragraph('p-011-0023');
  const {promise, resolve} = Promise.withResolvers();
  const {follow} = open('011', 'gengchen-78', [q,p], () => promise, '?art=1');
  const ref = (id, quote, edition = 'gengchen-78') => ({edition, chapter:'011', id, quote});
  follow(p, '緩緩的說');
  const data = [
    [ref(q.id, '緩緩的說'), ref(p.id, '這實在')],
    [ref(p.id, '鳳姐兒說道，這實在沒法兒了'), ref(p.id, '緩緩的說', 'wikisource-120')],
    [ref(p.id, '你可緩緩的說')],
    [ref(p.id, '鳳姐兒說道，暫且無妨，精神還好呢')]
  ];
  resolve(data.map((sources, i) => ({id:String(i), panel:i+1, src:String(i), sources})));
  await loaded();
  const figure = p.children.at(-1);
  assert.equal(figure.dataset.frame, '2');
  follow(p, '這實在沒法兒了', {ctrlKey:true});
  assert.equal(figure.dataset.frame, '2');
  follow(p, '精神還好呢');
  assert.equal(figure.dataset.frame, '3');
  follow(p, '緩緩的說');
  follow(p, '鳳姐兒說道');
  follow(p, '這實在');
  follow(p, '無對應句');
  assert.equal(figure.dataset.frame, '2');
  follow(p, '這實在沒法兒了');
  assert.equal(figure.dataset.frame, '1');
});

test('紅樓夢圖文逐段讀按本版首見段放圖，每格只放一次，續引可回看，無圖段不加內容', async () => {
  const folder = '_data/honglou_full/';
  for (const file of readdirSync(folder).filter(f => /^c\d{3}\.json$/.test(f))) {
    const {number, frames} = JSON.parse(read(folder + file));
    const data = frames.map((f, i) => ({
      id: f.id, panel: i + 1, href: '#frame-' + f.id, src: f.id + '.webp', alt: f.alt,
      sources: versions.flatMap(([side, edition]) => [f[side], ...(f[side+'More'] || [])].filter(Boolean)
        .map(([p]) => ({edition, chapter: number, id: 'p-' + number + '-' + p})))
    }));
    for (const [side, edition] of versions) {
      const cited = frames.filter(f => f[side]);
      if (!cited.length) continue;
      const html = read('_books/honglou-' + edition + '-' + number + '.html');
      const entries = Array.from(html.matchAll(/<p id="(p-\d{3}-\d{4})"/g), m => paragraph(m[1]));
      let fetches = 0;
      const {toggle, emit} = open(number, edition, entries, async (...args) => {
        assert.deepEqual(args, ['honglou', edition, number]);
        fetches++;
        return data;
      });
      assert.equal(fetches, 0);
      toggle.onclick();
      await loaded();
      assert.equal(fetches, 1);
      const seen = new Set();
      for (const p of entries) {
        const expected = cited.filter(f => [f[side], ...(f[side+'More'] || [])]
          .some(([n]) => p.id === 'p-' + number + '-' + n)).map(f => f.id);
        const shared = expected.filter(id => seen.has(id));
        const first = expected.filter(id => !seen.has(id));
        const where = edition + ' ' + p.id;
        assert.equal(p.children.length, Number(!!shared.length) + Number(!!first.length), where);
        if (first.length) {
          const figure = p.children.at(-1);
          assert.equal(figure.dataset.for, p.id);
          const [expand, caption] = figure.children;
          const [, jump, prev, , next] = caption.children;
          for (const id of first) {
            assert.equal(figure.dataset.frame, id, where);
            assert.equal(expand.firstChild.src, id + '.webp');
            assert.equal(jump.href, '#frame-' + id);
            seen.add(id);
            next.onclick();
          }
          assert.equal(figure.dataset.frame, first[0]);
          prev.onclick();
          assert.equal(figure.dataset.frame, first.at(-1));
        }
        if (shared.length) {
          const buttons = p.children[0].children.filter(n => n.tag === 'button');
          assert.deepEqual(buttons.map(b => b.dataset.figure), shared, where);
          for (const b of buttons) {
            b.onclick();
            const figure = entries.flatMap(entry => entry.children).find(n => n.dataset.frame === b.dataset.figure);
            assert.ok(figure && figure.dataset.for < p.id, where);
            const back = figure.children[1].children.at(-1);
            assert.equal(back.dataset.backToText, '');
            back.onclick();
          }
        }
      }
      assert.equal(seen.size, cited.length);
      emit('pair:open');
      assert(entries.every(p => p.children.every(n => n.hidden)));
      toggle.onclick();
      assert(entries.every(p => p.children.every(n => !n.hidden)));
      assert.equal(fetches, 1);
    }
  }
});

test('載圖中開對照欄不重疊，指定格及換圖狀態保留，單張失敗時回跳仍正確', async () => {
  const p = paragraph('p-011-0002'), q = paragraph('p-011-0003');
  const {promise, resolve} = Promise.withResolvers();
  const {emit, toggle, location} = open('011', 'gengchen-78', [p, q], () => promise, '?art=1&frame=02');
  emit('pair:open');
  resolve(['01','02','03'].map((id, i) => ({
    id, panel: i + 1, href: '#' + id, src: id, alt: id,
    sources: [p, q].map(n => ({edition:'gengchen-78', chapter:'011', id:n.id}))
  })));
  await loaded();
  const figure = p.children[0];
  assert.equal(figure.hidden, true);
  emit('pair:close');
  assert.equal(figure.dataset.frame, '02');
  const [expand, caption] = figure.children;
  const failed = expand.firstChild;
  failed.onerror();
  assert.equal(figure.dataset.frame, '03');
  assert.equal(caption.children[1].href, '#03');
  const refs = q.children[0].children.filter(n => n.tag === 'button');
  assert.equal(refs[1].disabled, true);
  refs[0].onclick();
  failed.onerror();
  assert.equal(figure.dataset.frame, '01');
  toggle.onclick();
  assert.equal(location.searchParams.get('art'), '0');
  assert.equal(figure.hidden, true);
  toggle.onclick();
  assert.equal(figure.dataset.frame, '01');
  expand.firstChild.onerror();
  expand.firstChild.onerror();
  assert.equal(expand.hidden, true);
  refs[2].onclick();
  assert.equal(figure.dataset.frame, '03');
  assert.equal(expand.firstChild.src, '03');
  assert.equal(expand.hidden, false);
  assert.equal(caption.children[5].textContent, '重試缺圖');
  caption.children[5].onclick();
  assert.equal(caption.children[5].hidden, true);
  assert.equal(refs[0].disabled, false);
});
