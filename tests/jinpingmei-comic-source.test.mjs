import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const reader = read('assets/js/jinpingmei-comic-source.js');

function openParagraph(chapter, page, panel, id) {
  const serial = String(chapter).padStart(3, '0');
  const href = `https://swanky.github.io/jinpingmei/comic/${serial}/`;
  const window = {};
  runInNewContext(read(`assets/jinpingmei-comic/ch${chapter}/book.js`), { window });
  const back = { hidden: true };
  const links = [];
  const nodes = {
    'comic-entry': { dataset: { chapter }, href },
    'return-origin': back,
    [id]: { after: link => links.push(link) },
  };
  const document = { getElementById: key => nodes[key], createElement: () => ({}) };
  const location = { search: `?comicPage=${page}&panel=${panel}`, hash: '#' + id };
  runInNewContext(reader, { window, document, location, URL, URLSearchParams });
  return { back, links, href };
}

for (const [chapter, page, panel, id, quote] of [
  [6, 26, 1, 'p-006-0019', '今日好夕彈個曲兒我下酒'],
  [7, 1, 1, 'p-007-0001', '我做媒人實可能'],
  [10, 29, 3, 'p-010-0028', '雖然異數同飛鳥'],
  [11, 25, 2, 'p-011-0025', '舞裙歌板逐時新'],
  [12, 5, 1, 'p-012-0009', '愛妾潘六兒拜'],
]) {
  test(`跨段原文 ${id} 頁首與段末都能返回第 ${page} 頁第 ${panel} 格`, () => {
    const html = read(`_jinpingmei/${String(chapter).padStart(3, '0')}.html`);
    const paragraph = html.split(`id="${id}"`)[1]?.split('</p>')[0];
    assert.ok(paragraph?.includes(quote));
    const { back, links, href } = openParagraph(chapter, page, panel, id);
    assert.equal(back.hidden, false);
    assert.equal(back.href, `${href}?panel=${panel}#ch${chapter}-p${page}`);
    assert.equal(links.length, 1);
    assert.equal(links[0].href, back.href);
    assert.equal(links[0].textContent, back.textContent);
  });
}

test('第六回點曲格的主要原文仍能返回，錯格連結則保留該段第一格', () => {
  const main = openParagraph(6, 26, 1, 'p-006-0020');
  assert.equal(main.back.href, main.href + '?panel=1#ch6-p26');
  const unrelated = openParagraph(6, 23, 1, 'p-006-0019');
  assert.equal(unrelated.back.hidden, true);
  assert.equal(unrelated.links.length, 1);
  assert.equal(unrelated.links[0].href, unrelated.href + '?panel=1#ch6-p24');
});
