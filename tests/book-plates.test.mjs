import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {platesFor, verse} from '../assets/js/jinpingmei-verse.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('百回按原文段序列出配圖，兩版分別 28、24 處，逐段讀和對照欄相符', () => {
  const files = new Set();
  for (const [edition, prefix, total, supplements] of [['wanli', '', 28, 6], ['chongzhen', 'chongzhen-', 24, 8]]) {
    const all = [];
    for (let n = 1; n <= 100; n++) {
      const chapter = String(n).padStart(3, '0');
      const html = read('_jinpingmei/' + prefix + chapter + '.html');
      const ids = Array.from(html.matchAll(/<p id="(p-\d{3}-\d{4})">/g), m => m[1]);
      const rows = platesFor(edition, chapter);
      assert.deepEqual(rows.map(p => p.id), ids.filter(id => verse(edition, id)), edition + chapter);
      for (const {id, file, alt, title, caption, supplement, after} of rows) {
        assert.equal(id.slice(2, 5), chapter);
        assert.match(file, /^verse\/[\w-]+\.webp$/);
        assert.ok(alt.trim() && title.trim() && caption.trim());
        assert.equal(typeof supplement, 'boolean');
        assert.deepEqual(verse(edition, id), supplement ? {file, alt, title, supplement} : {file, alt, title});
        if (!file.startsWith('verse/vine-')) assert.equal(after, undefined);
        files.add(file);
      }
      all.push(...rows);
    }
    assert.equal(all.length, total);
    assert.equal(new Set(all.map(p => p.file)).size, total);
    assert.equal(all.filter(p => p.supplement).length, supplements);
  }
  assert.equal(files.size, 30);
});

test('無圖、缺對應版本或別回同段都不借用配圖', () => {
  assert.deepEqual(platesFor('wanli', '000'), []);
  assert.deepEqual(platesFor('wanli', '001'), []);
  assert.deepEqual(platesFor('unknown', '027'), []);
  assert.deepEqual(platesFor('chongzhen', '008'), []);
  assert.equal(verse('wanli', 'p-008-0001').file, 'verse/8.webp');
  assert.equal(verse('wanli', 'p-009-0001'), null);
  assert.equal(verse('chongzhen', 'p-008-0001'), null);
  assert.equal(verse('wanli', 'p-054-0016'), null);
  assert.deepEqual(platesFor('wanli', '054').map(p => p.id), ['p-054-0023']);
  assert.deepEqual(platesFor('chongzhen', '054').map(p => p.id), ['p-054-0016', 'p-054-0017', 'p-054-0018']);
});

test('第二十七回兩張補畫各依本版段號，接續格號與圖說依漫畫原稿', () => {
  const window = {};
  runInNewContext(read('assets/jinpingmei-comic/ch27/book.js'), {window});
  const insets = window.comicChapters[27].pages.flatMap(page => page.panels).filter(p => p.insetCaption);
  assert.deepEqual(Array.from(insets, p => p.id), ['jpm-027-0034', 'jpm-027-0038']);
  for (const [edition, ids] of [['wanli', ['p-027-0026', 'p-027-0036']], ['chongzhen', ['p-027-0024', 'p-027-0031']]]) {
    const rows = platesFor(edition, '027').filter(p => p.after);
    assert.deepEqual(rows.map(p => p.id), ids);
    rows.forEach((p, i) => {
      assert.equal(p.file, 'verse/vine-' + (i + 1) + '.webp');
      assert.equal(p.after, insets[i].id);
      assert.equal(p.caption, insets[i].insetCaption);
    });
  }
});

test('開關對照欄保留逐段讀偏好和原段位置，直接換讀只關欄一次', () => {
  for (const initial of [true, false]) {
    const document = new EventTarget(), window = new EventTarget();
    const element = () => ({
      dataset:{}, style:{}, classList:{toggle(){}}, isConnected:true,
      setAttribute(k,v){this[k]=v}, getAttribute(k){return this[k]},
      addEventListener(){}, append(){}, remove(){},
      scrollIntoView(){assert.fail('對讀期間不捲到已收起的圖')}
    });
    const figures = [], writes = [], urls = [];
    let offset = initial ? 300 : 0, switches = 0;
    const paragraph = {
      id:'p-008-0001', before(figure){figures.push(figure)},
      getBoundingClientRect(){
        const top = 30 + (figures.length && !figures[0].hidden ? 300 : 0) - offset;
        return {top, bottom:top + 400};
      }
    };
    const button = {...element(), dataset:{edition:'wanli', images:'/gallery/'}};
    const header = {getBoundingClientRect:() => ({bottom:64})};
    const nodes = {
      illustrate:button,
      'reader-options':{...element(), parentElement:{...element(), closest:() => header}},
      'chapter-body':{...element(), querySelectorAll:() => [paragraph], getBoundingClientRect:() => ({top:-offset})}
    };
    Object.assign(document, {body:element(), createElement:element, getElementById:id => nodes[id] || element()});
    window.scrollBy = ({top}) => {offset += top};
    const location = new URL('https://example.org/text/008/?art=' + Number(initial) + '#p-008-0001');
    const history = {replaceState(state, title, url){urls.push(url.href)}};
    const localStorage = {setItem(key,value){writes.push([key,String(value)])}};
    const emit = name => document.dispatchEvent(new Event(name));
    document.addEventListener('pair:read-inline', () => {switches++; emit('pair:close')});
    runInNewContext(read('assets/js/jinpingmei-leaves.js').replace(/^import .*;$/gm,''), {
      verse, window, document, location, history, localStorage, URL, CustomEvent:Event, requestAnimationFrame:fn => fn()
    });
    writes.length = 0;
    emit('pair:open');
    emit('pair:open');
    window.dispatchEvent(new Event('load'));
    assert.equal(button['aria-pressed'], 'false');
    assert.equal(paragraph.getBoundingClientRect().top, 30);
    emit('pair:close');
    assert.equal(button['aria-pressed'], String(initial));
    assert.equal(paragraph.getBoundingClientRect().top, 30);
    assert.deepEqual(writes, []);
    assert.deepEqual(urls, []);
    emit('pair:open');
    button.onclick();
    assert.equal(switches, 1);
    assert.equal(button['aria-pressed'], 'true');
    assert.equal(figures.length, 1);
    assert.equal(figures[0].hidden, false);
    assert.equal(paragraph.getBoundingClientRect().top, 30);
    assert.deepEqual(writes, [['jpm-illuminated','true']]);
    assert.deepEqual(urls, ['https://example.org/text/008/?art=1#p-008-0001']);
    button.onclick();
    assert.equal(button['aria-pressed'], 'false');
    assert.equal(switches, 1);
  }
});

test('圖文逐段讀整回只放同一張圖一次，換圖不重複，其他引文都能連回原圖', () => {
  const source = read('assets/js/jinpingmei-leaves.js').replace(/^import .*;$/gm,'');
  const routes = JSON.parse(read('_data/jinpingmei_comic_routes.json'));
  const catalog = {};
  for (let i = 1; i <= 100; i++) {
    runInNewContext(read('assets/jinpingmei-comic/ch' + i + '/book.js'), {window:catalog});
  }
  const element = tag => ({
    tag, children:[], dataset:{}, style:{}, classList:{toggle(){}}, isConnected:true,
    setAttribute(){}, addEventListener(){}, remove(){}, focus(){}, scrollIntoView(){},
    append(...nodes){this.children.push(...nodes)},
    before(node){this.children.push(node)}
  });
  for (const [key,numbers] of Object.entries(routes)) {
    const [ed,chapter] = key.split('-');
    const html = read('_jinpingmei/' + (ed === 'wanli' ? '' : 'chongzhen-') + chapter + '.html');
    const entries = Array.from(html.matchAll(/<p id="(p-\d{3}-\d{4})">/g), m => ({...element(),id:m[1]}));
    const book = Object.fromEntries(numbers.map(n => [n,catalog.comicChapters[n]]));
    const wanted = new Set(platesFor(ed,chapter).map(p => p.file));
    const citations = new Set();
    for (const data of Object.values(book)) for (const page of data.pages) for (const f of page.panels) {
      for (const id of f.sources[ed]) if (id.slice(2,5) === chapter) {
        wanted.add(f.image.replace(/\.jpg$/,'.webp'));
        citations.add(id + '/' + f.id);
      }
    }
    const nodes = {
      'chapter-body': {...element(),querySelectorAll:() => entries},
      illustrate: {...element(),dataset:{edition:ed,images:'',base:'/comic/'}},
      'reader-options': {...element(),parentElement:element()}
    };
    const document = {body:element(),getElementById:id => nodes[id] || element(), createElement:element,addEventListener(){}};
    const location = {href:'https://example.org/?art=1',hash:''};
    runInNewContext(source,{document,window:{comicChapters:book},verse,location,URL});
    const shown = new Set(), links = new Set();
    for (const p of entries) for (const node of p.children) {
      if (node.className === 'jpm-shared-art') {
        const buttons = node.children.filter(b => b.tag === 'button');
        assert.ok(buttons.length);
        if (buttons.length > 1) {
          assert.equal(node.tag, 'details');
          assert.equal(node.children[0].tag, 'summary');
          assert.equal(node.children[0].textContent, '回看前文配圖（' + buttons.length + ' 張）');
          const labels = new Set();
          for (const b of buttons) {
            const [where, description] = b.children;
            assert.match(where.textContent, /^第 \d+ 段・圖 \d+$/);
            assert.ok(description.textContent?.trim());
            labels.add(where.textContent);
          }
          assert.equal(labels.size,buttons.length);
        } else assert.equal(node.tag, 'div');
        for (const b of buttons) {
          links.add(p.id + '/' + b.dataset.figure);
          b.onclick();
        }
        continue;
      }
      const [open, caption] = node.children;
      const image = open.children[0], next = caption.children[3];
      const count = Number(next.textContent?.split('／')[1]) || 1;
      for (let i=0; i<count; i++) {
        assert(!shown.has(image.src), key + ' 重複出圖 ' + image.src);
        shown.add(image.src);
        if (node.dataset.frame) links.add(p.id + '/' + node.dataset.frame);
        if (count > 1) next.onclick();
      }
    }
    assert.deepEqual(shown,wanted,key + ' 配圖與漫畫清單');
    assert.deepEqual(links,citations,key + ' 正文與畫格對應');
    if (key === 'chongzhen-053') {
      const before = entries.find(p => p.id === 'p-053-0011').children.find(n => n.tag === 'figure');
      const menu = entries.find(p => p.id === 'p-053-0014').children.find(n => n.tag === 'details');
      const first = menu.children.find(b => b.dataset.figure === 'jpm-053-0041');
      const second = menu.children.find(b => b.dataset.figure === 'jpm-053-0042');
      first.onclick();
      assert.equal(before.dataset.frame, first.dataset.figure);
      assert.equal(second.children[0].textContent, '第 11 段・圖 2');
      before.children[0].children[0].onerror();
      assert.equal(first.disabled, true);
      assert.equal(second.children[0].textContent, '第 11 段・圖 1');
      second.onclick();
      assert.equal(before.dataset.frame, second.dataset.figure);
      assert.equal(before.children[1].children[3].textContent, '換圖 1／3');
    }
  }
});
