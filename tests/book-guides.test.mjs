// 通用每回白話導讀（_data/book_guides/<book>.json）的機械檢查；規則見 tools/check_book_guides.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync, readdirSync } from 'node:fs';
import { checkGuides, guideEdition } from '../tools/check_book_guides.mjs';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';

const books = parseYamlSequence(readFileSync('_data/books.yml', 'utf8'));
for (const book of books.filter((b) => existsSync(`_data/book_guides/${b.id}.json`))) {
  test(`《${book.title}》導讀通過機械檢查（段落編號、人名在原文、禁詞、原文雜湊）`, () => {
    const data = JSON.parse(readFileSync(`_data/book_guides/${book.id}.json`, 'utf8'));
    assert.deepEqual(Object.keys(data), [guideEdition(book.id)]);
    const entries = data[guideEdition(book.id)];
    // 《水滸傳》七十回本的導讀要涵蓋每一回；短篇集補成全本之後，最早的 12 篇與 14 篇不能少
    assert.deepEqual(checkGuides(book.id, entries, { requireAll: book.id === 'shuihu' }), []);
    const least = { liaozhai: 12, 'tang-chuanqi': 14 }[book.id] || 0;
    for (let n = 1; n <= least; n++) assert.ok(entries[`c${n}`], `${book.id} 第 ${n} 篇少了導讀`);
    assert.deepEqual(Object.keys(entries).filter((k) => !entries[k].words), [], '這幾回有導讀，卻沒有難詞解釋');
  });
}

test('首頁「從哪讀起」只推薦有導讀的回', () => {
  const picked = books.filter((b) => b.start_here);
  assert.ok(picked.length >= 2);
  for (const book of picked) {
    const entries = JSON.parse(readFileSync(`_data/book_guides/${book.id}.json`, 'utf8'))[book.primary_edition];
    for (const n of String(book.start_here).split(',')) assert.ok(entries[`c${n}`]?.brief, `${book.id} 第 ${n} 回沒有導讀摘要`);
  }
});

test('有導讀的回才標 sitemap: true，兩邊必須一一對應（補了導讀要重跑 import_book_chapters）', () => {
  const guided = new Set();
  for (const f of readdirSync('_data/book_guides').filter((x) => x.endsWith('.json'))) {
    const data = JSON.parse(readFileSync(`_data/book_guides/${f}`, 'utf8'));
    for (const [edition, entries] of Object.entries(data)) {
      for (const k of Object.keys(entries)) guided.add(`${f.slice(0, -5)}-${edition}-${k.slice(1).padStart(3, '0')}.html`);
    }
  }
  const marked = new Set(readdirSync('_books').filter((f) => /^sitemap: true$/m.test(readFileSync(`_books/${f}`, 'utf8').split(/^---$/m)[1] ?? '')));
  assert.ok(guided.size > 0);
  assert.deepEqual([...marked].sort(), [...guided].sort());
});

test('_config.yml 的 defaults 不用「*」路徑：Jekyll 對全站每個檔重新展開，建置會慢好幾分鐘', () => {
  const config = readFileSync('_config.yml', 'utf8');
  const paths = [...config.slice(config.search(/^defaults:/m)).matchAll(/^\s*path:\s*"([^"]*)"/gm)].map((m) => m[1]);
  assert.ok(paths.length > 5);
  assert.deepEqual(paths.filter((p) => p.includes('*')), []);
  // 寫真書 PDF 因此改成逐本列路徑，漏列就會跑進 sitemap
  const pdfs = globSync('jinpingmei/photobook/*/*.pdf').map((p) => p.replaceAll('\\', '/'));
  assert.deepEqual(pdfs.filter((p) => !paths.includes(p)), [], '這些 PDF 還沒在 _config.yml 設成不列入 sitemap');
});
