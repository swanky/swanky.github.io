import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { parseFrontMatter } from '../tools/validate_content.mjs';

const books = parseYamlSequence(readFileSync('_data/books.yml', 'utf8')).filter(b => b.status === 'published');
const scenes = JSON.parse(readFileSync('_data/book_scenes.json', 'utf8'));

test('每部書各有三組對讀，標題、提問、兩段原文及細讀俱全', () => {
  assert.deepEqual(Object.keys(scenes).sort(), books.map(b => b.id).sort());
  const ids = new Set();
  for (const rows of Object.values(scenes)) {
    assert.equal(rows.length, 3);
    for (const { id, title, question, lines, reading } of rows) {
      assert.match(id, /^[a-z]+(?:-[a-z]+)*$/);
      assert.ok(!ids.has(id), id);
      ids.add(id);
      assert.match(title, /\S/);
      assert.match(question, /.+？$/);
      assert.match(reading, /.+？$/);
      assert.equal(lines.length, 2);
      assert.notEqual(lines[0].url, lines[1].url, id);
      for (const line of lines) {
        for (const key of ['label', 'quote', 'note']) assert.match(line[key], /\S/, id);
      }
    }
  }
});

for (const book of books) {
  test(`《${book.title}》對讀引文逐字核對所連版本、回次及段落`, () => {
    const originals = new Map();
    for (const { url, label, quote } of scenes[book.id].flatMap(scene => scene.lines)) {
      // 短篇集的網址是 /書/篇名/，篇序從段落編號看
      const match = book.unit === '篇' ? url.match(/^\/([\w-]+)\/()[a-z][a-z-]*\/#(p-(\d{3})-\d{4})$/)
        : url.match(/^\/([\w-]+)\/text\/(?:([a-z0-9-]+)\/)?(\d{3})\/#(p-\3-\d{4})$/);
      assert.ok(match, url);
      const [id, chapter, anchor] = book.unit === '篇' ? [match[1], match[4], match[3]] : [match[1], match[3], match[4]];
      const editionId = match[2] || book.primary_edition;
      assert.equal(id, book.id, url);
      const edition = book.editions.find(e => e.id === editionId);
      assert.ok(edition, url);
      const file = book.flagship_url
        ? `_jinpingmei/${editionId === book.primary_edition ? '' : editionId + '-'}${chapter}.html`
        : `_books/${id}-${editionId}-${chapter}.html`;
      const { data, body } = parseFrontMatter(readFileSync(file, 'utf8'));
      assert.equal(data.permalink + '#' + anchor, url);
      assert.equal(data.edition_id ?? data.edition, editionId, url);
      assert.equal(data.chapter, Number(chapter), url);
      // 多位作者的選集每篇各有來源頁，只要求同一個網站
      assert.ok(decodeURI(data.source_url).startsWith(book.authors_vary ? new URL(edition.source_page).origin : edition.source_page), url);
      if (book.editions.length > 1) assert.ok(label.startsWith(edition.label.split('（')[0] + '・'), label);
      // 《西遊記》部分回目逐字記數，如「第四九回」。
      const chapterLabel = data.label.replace(/^第([二三四五六七八九])([一二三四五六七八九])回$/, '第$1十$2回')
        .replace('第一○○回', '第一百回');
      assert.ok(label.split('・').includes(chapterLabel), label);
      const paragraph = body.match(new RegExp(`<p id="${anchor}"[^>]*>([\\s\\S]*?)</p>`));
      assert.ok(paragraph, url);
      originals.set(url, paragraph[1].replace(/<[^>]*>/g, ''));
      assert.ok(originals.get(url).includes(quote), `${url} 找不到「${quote}」`);
    }
    for (const { detail, lines, id } of scenes[book.id]) {
      const phrases = [...detail.matchAll(/「([^」]+)」/g)];
      assert.ok(phrases.length, id);
      for (const [, phrase] of phrases) {
        assert.ok(lines.some(line => originals.get(line.url).includes(phrase)), id + ' 找不到「' + phrase + '」');
      }
    }
  });
}
