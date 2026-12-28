import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preparePages, findPages } from '../assets/js/site-finder.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');

const header = read('_includes/header.html');
const nav = JSON.parse(read('_data/navigation.json'));
const links = nav.links;
const head = read('_includes/head.html');
const mainJs = read('assets/js/main.js');
const css = read('assets/css/site-overview.css');

test('navbar 原樣保留，總覽面板是補充不是替代', () => {
  assert.match(header, /class="dropdown"/, '原本的下拉導覽必須保留');
  assert.match(header, /mobile-nav-toggle/, '行動版漢堡選單必須保留');
  assert.match(header, /popovertarget="site-overview"/);
  assert.match(header, /id="site-overview"[^>]*popover/);
});

test('總覽面板分組沿用 navbar 分類且資料驅動', () => {
  const groups = nav.overview.filter(key => key !== 'more');
  assert.deepEqual(groups.map(key => links[key].label), ['攝影寫真', '技術顧問', '教育訓練', '自我探索', '古典文學']);
  assert.ok(groups.every(key => nav.primary.includes(key)));
  assert.match(header, /for section_id in nav\.primary/);
  assert.match(header, /for section_id in nav\.overview/);
  assert.match(header, /for t in nav_tools/, '自我探索工具需由資料檔生成');
  assert.match(header, /for b in site\.data\.books/, '書單需由資料檔生成');
});

test('總覽面板具備舊瀏覽器退路與可及性狀態', () => {
  assert.match(mainJs, /'showPopover' in HTMLElement\.prototype/);
  assert.match(mainJs, /site-overview-open/);
  assert.match(mainJs, /event\.key === 'Escape'/);
  assert.match(header, /popovertarget="site-overview" aria-expanded="false"/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('總覽樣式表有掛進 head', () => {
  assert.match(head, /assets\/css\/site-overview\.css/);
});

test('主選單的漫畫只列在金瓶梅宇宙子選單內', () => {
  assert.ok(nav.primary.includes('books') && links.books.children.includes('jinpingmei'));
  assert.ok(links.jinpingmei.children.includes('comic'));
  assert.equal(links.comic.url, '/jinpingmei/comic/');
  assert.equal(links.comic.skip_transition, true);
  assert.deepEqual(Object.keys(links).filter(id => links[id].children?.includes('comic')), ['jinpingmei']);
});

test('三組導覽的代號都有目的地，攝影總覽可另排序，所有主選單入口都能從總覽找到', () => {
  const walk = (ids, panel, depth = 0) => {
    assert.ok(depth <= 2, '選單最多展開兩層');
    assert.equal(new Set(ids).size, ids.length);
    return ids.flatMap(id => {
      const link = links[id];
      assert.ok(link?.label, id);
      if (link.target) assert.ok(link.children.includes(link.target), id);
      const children = (panel && link.overview_items) || link.children;
      if (id !== 'more') assert.match((link.target ? links[link.target] : link).url, /^\/(?!\/)/, id);
      return [...(link.url ? [link.url] : []), ...(children ? walk(children, panel, depth + 1) : [])];
    });
  };
  const primary = walk(nav.primary, false);
  const overview = walk(nav.overview, true);
  for (const list of [primary, overview]) {
    assert.equal(list.length, new Set(list).size);
    for (const path of ['/', '/jinpingmei/comic/', '/photography/archive/']) assert.ok(list.includes(path), path);
  }
  assert.deepEqual(new Set(overview), new Set([...primary, '/readers/atlas/']));
  assert.deepEqual(nav.footer, ['story', 'photography', 'technical', 'education', 'explore', 'books', 'press', 'nft', 'articles', 'feed']);
  for (const id of nav.footer) assert.ok(links[id]?.url, id);
  assert.equal(links.contact.url, '/contact/');
  assert.deepEqual(Object.values(links).filter(link => link.url).map(link => link.url).sort(),
    [...overview, '/contact/', '/feed.xml'].sort());
  assert.ok(!header.includes('class=\\"active'), '避免把反斜線寫入 HTML 屬性');
  assert.ok(header.includes('data-index="{{ \'/assets/data/site-pages.json\' | relative_url }}'));
  assert.match(read('_includes/scripts.html'), /assets\/js\/site-finder\.js/);
});

test('站內搜尋依標題、導覽名稱和路徑找頁面，支援不同版本及章回數字', () => {
  const data = [
    ['/jinpingmei/comic/064/', '第六十四回｜金瓶梅詞話漫畫'],
    ['/jinpingmei/text/064/', '金瓶梅詞話（萬曆本）｜第六十四回'],
    ['/jinpingmei/text/chongzhen/064/', '新刻繡像批評金瓶梅（崇禎本）｜第六十四回'],
    ['/jinpingmei/comic/', '金瓶梅詞話漫畫'],
    ['/technical/ai/', '臺灣 AI']
  ];
  const rows = preparePages(data, new Map([[data[3][0], '漫畫入口']]));
  const paths = term => findPages(rows, term).map(row => row.path);
  assert.equal(paths('漫畫')[0], data[3][0]);
  assert.deepEqual(paths('漫畫 第６４回'), [data[0][0]]);
  assert.deepEqual(paths('金瓶梅漫畫第64回'), [data[0][0]]);
  assert.equal(paths('金瓶梅漫畫')[0], data[3][0]);
  assert.deepEqual(findPages(preparePages([['/xiyou/text/000/', '序']]),'第0回'), []);
  assert.equal(paths('原文 第64回').length, 2);
  assert.deepEqual(paths('崇禎 原文'), [data[2][0]]);
  assert.deepEqual(paths('入口'), [data[3][0]]);
  assert.deepEqual(paths('台灣 ai'), [data[4][0]]);
  assert.deepEqual(paths('/technical/ai/'), [data[4][0]]);
  assert.deepEqual(paths('  '), []);
});
