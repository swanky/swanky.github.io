import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { answerFor } from '../assets/js/reader-fiction.js';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const html = read('_includes/reader-scenes/fiction.html');
const cards = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(m => m[1]);
const sourceLink = /href="\{\{ '([^']+)' \| relative_url \}\}#(p-\d{3}-\d{4})"/;
const sources = [
  ['_jinpingmei/chongzhen-002.html', '崇禎本', 'p-002-0016'],
  ['_books/shuihu-gutenberg-23863-023.html', '七十回本', 'p-023-0019'],
  ['_jinpingmei/002.html', '萬曆本', 'p-002-0015'],
  ['_books/honglou-wikisource-120-003.html', '黛玉', 'p-003-0020'],
  ['_books/honglou-wikisource-120-003.html', '寶玉', 'p-003-0023'],
];
const strip = s => s.replace(/<[^>]*>/g, '');
const quote = card => strip(card.match(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/)[1]);

test('五段摘引逐字對上指定底本、回目與段落，原文入口不依賴腳本', () => {
  assert.equal(cards.length, sources.length);
  cards.forEach((card, i) => {
    const [file, edition, id] = sources[i];
    const src = read(file);
    const [, url, target] = card.match(sourceLink);
    assert.equal(target, id);
    assert.ok(card.includes(edition));
    assert.equal(src.match(/^permalink:\s*"?([^"\s]+)/m)[1], url);
    const original = src.match(new RegExp('<p id="' + id + '">([\\s\\S]*?)</p>'))[1];
    assert.ok(strip(original).includes(quote(card)), file + '#' + id);
    assert.doesNotMatch(card, /<(?:blockquote|a)\b[^>]*\bhidden\b/);
    if (i === 4) {
      const reply = '賈母笑道：「可又是胡說，你又何曾見過他？」';
      assert.ok(original.includes(reply) && html.includes(reply));
    }
  });
});

test('三個線索分別按起風、頭巾與目光比對，選項和揭示一致', () => {
  const matches = (key, word) => cards.slice(0, 3).map(card =>
    card.match(new RegExp('data-clue="' + key + '">([^<]+)'))[1].includes(word));
  assert.deepEqual(matches('cause', '風'), [true, false, true]);
  assert.deepEqual(matches('hit', '頭巾'), [false, true, true]);
  assert.deepEqual(matches('look', '婦人便慌忙陪笑'), [true, false, true]);
  assert.deepEqual(matches('look', '回過臉來看'), [false, true, false]);
  for (const choice of ['甲', '乙', '丙', '略過']) {
    assert.ok(html.includes('data-pick="' + choice + '"'));
    assert.equal(answerFor(choice).includes('你找到了'), choice === '乙');
    assert.ok(answerFor(choice).includes('乙'));
  }
});

test('分鏡、兩人聲音、完整解說與再試都留在本文', () => {
  for (const anchor of ['try', 'shots', 'voices']) assert.ok(html.includes('id="' + anchor + '"'));
  for (const cut of ['man', 'woman']) {
    assert.ok(html.includes('data-cut="' + cut + '"'));
    assert.ok(html.includes('data-take="' + cut + '"'));
  }
  assert.match(quote(cards[3]), /心下想道/);
  assert.match(quote(cards[4]), /因笑道/);
  assert.match(html, /data-rf-again>再試一次/);
  assert.match(html, /<p [^>]*data-answer>/);
  assert.equal(html.match(/data-reading=/g).length, 3);
  assert.doesNotMatch(html, /<a\s[^>]*href="(?!\{\{ '[^']+' \| relative_url \}\})/);
});
