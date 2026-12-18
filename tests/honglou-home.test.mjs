/** 首頁跨版本引用。改動第三回、角色圖、情節索引或頁面時，確認入口仍可用。 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const home = read('_layouts/honglou-home.html');
const original = read('_books/honglou-wikisource-120-003.html');
const early = read('_books/honglou-gengchen-78-003.html');
const paragraph = (html, id) => html.match(new RegExp('<p id="p-003-' + id + '">([\\s\\S]*?)</p>'))?.[1];

test('寶黛初會兩段各自連回原文，側批與正文分列', () => {
  const voices = [...home.matchAll(/href="[^"]*#p-003-(\d{4})">\s*<span class="reason">[^<]+<\/span>\s*<blockquote>(.*?)<\/blockquote>/g)];
  assert.deepEqual(voices.map(m => m[1]), ['0020', '0023']);
  for (const [, id, quote] of voices) {
    assert.ok(paragraph(original, id)?.includes(quote.replace(/<[^>]+>/g, '')), id);
  }
  for (const id of ['0021', '0022']) assert.ok(paragraph(original, id));
  const note = home.match(/class="margin-note">「(.+?)」/)[1];
  assert.ok(early.includes('<span class="bk-ann-src">甲戌側批</span><span class="bk-ann-text">' + note + '</span>'));
  assert.ok(paragraph(early, '0023')?.includes('這個妹妹我曾見過的。'));
});

test('人物連結與社群預覽圖都有對應素材', () => {
  const people = JSON.parse(read('_data/book_characters/honglou.json'));
  const slugs = home.match(/assign portraits = '([^']+)'/)[1].split(',');
  const scenes = home.match(/assign scenes = '([^']+)'/)[1].split(',');
  assert.equal(slugs.length, scenes.length);
  slugs.forEach((slug, i) => {
    const person = people.find(c => c.slug === slug);
    assert.ok(person && existsSync('assets/img/books/honglou/characters/' + person.image), slug);
    assert.ok(paragraph(original, scenes[i]), scenes[i]);
  });
  assert.ok(existsSync(home.match(/og_image='\/([^']+)'/)[1]));
});

test('章回依回號配對，缺回不錯接下回，情節索引覆蓋主版本', () => {
  const anchors = JSON.parse(read('_data/book_anchors/honglou-wikisource-120.json'));
  assert.match(home, /early\s*\|\s*where: 'chapter', c.chapter/);
  for (let n = 1; n <= 120; n++) {
    const key = String(n).padStart(3, '0');
    assert.ok(anchors['c' + n]?.length, key);
    assert.equal(existsSync('_books/honglou-gengchen-78-' + key + '.html'), n <= 78 && n !== 67, key);
  }
});
