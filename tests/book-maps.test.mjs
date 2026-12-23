import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';

const maps = JSON.parse(readFileSync('_data/book_maps.json', 'utf8'));
const books = parseYamlSequence(readFileSync('_data/books.yml', 'utf8'));
const svgs = (html) => html.match(/<svg[\s\S]*?<\/svg>/g) || [];

test('每張全書圖解都有桌機與手機兩版，嵌入的圖和工作檔一致', () => {
  for (const id of Object.keys(maps)) {
    assert.ok(books.some((b) => b.id === id), `${id} 不在 books.yml`);
    const art = `_includes/book/map/${id}.html`, work = `assets/diagrams/book-maps/${id}.html`;
    assert.ok(existsSync(art) && existsSync(work), `${id} 缺嵌入檔或工作檔`);
    const a = svgs(readFileSync(art, 'utf8'));
    assert.equal(a.length, 2, `${id} 要有桌機、手機兩張`);
    assert.deepEqual(a, svgs(readFileSync(work, 'utf8')), `${id} 兩邊的圖不一致`);
    for (const s of a) assert.match(s, /<title id=[^>]+>[^<]+<\/title>\s*<desc id=[^>]+>[^<]{40,}/, `${id} 的圖缺文字說明`);
  }
});

test('圖解的連結指到真的存在的回，回數在圖上找得到', () => {
  for (const [id, map] of Object.entries(maps)) {
    const book = books.find((b) => b.id === id);
    const art = readFileSync(`_includes/book/map/${id}.html`, 'utf8');
    const shown = new Set();
    for (const [, a, b] of art.matchAll(/>(\d+)(?:–(\d+))?(?: 回)?<\/text>/g)) for (let n = +a; n <= +(b || a); n++) shown.add(n);
    for (const g of map.groups) for (const { t, c } of g.items) {
      const file = `_books/${id}-${book.primary_edition}-${String(c).padStart(3, '0')}.html`;
      assert.ok(existsSync(file), `${id}「${t}」指到不存在的第 ${c} 回`);
      assert.ok(shown.has(c), `${id}「${t}」的第 ${c} 回沒有畫在圖上`);
    }
  }
});

test('水滸圖上每個人在標示的那幾回真的出現在原文裡', () => {
  const art = readFileSync('_includes/book/map/shuihu.html', 'utf8');
  const desc = art.match(/<desc[^>]*>([^<]+)/)[1];
  const alias = { 宋江: '宋公明|宋江', 魯智深: '魯達|魯智深', 盧俊義: '盧俊義|玉麒麟|盧員外' };
  const rows = [...desc.matchAll(/([一-鿿]{2,3})第 (\d+) 回出場，第 (\d+) 回上山/g)];
  assert.equal(rows.length, 12);
  for (const [, name, from, to] of rows) for (const n of [from, to]) {
    const text = readFileSync(`_books/shuihu-gutenberg-23863-${String(n).padStart(3, '0')}.html`, 'utf8').replace(/<[^>]+>/g, '');
    assert.match(text, new RegExp(alias[name] || name), `${name} 沒有出現在第 ${n} 回`);
  }
});
