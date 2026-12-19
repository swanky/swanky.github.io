import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { matches, tally } from '../assets/js/reader-uniform.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('_includes/reader-scenes/uniform.html');
const books = read('_data/photography_publications.yml').split(/^- title: /m).slice(1);
const answers = books.map(b => b.includes('role: 個人攝影作品書') ? 'solo' : 'team');

test('五本書的順序、署名與封面符合揭曉文字', () => {
  assert.deepEqual(answers, ['solo', 'solo', 'team', 'team', 'solo']);
  assert.deepEqual(books.map(b => b.split(/\r?\n/)[0]), [
    '《制服．女孩 × 史旺基》', '《制服．女孩 II × 史旺基》', '《高校制服戀物論》',
    '《2015臺灣高校制服年鑑》', '《制服．女孩 III × 史旺基》'
  ]);
  assert.match(books[2], /role: 擔任攝影/);
  assert.match(books[3], /role: 參與拍攝/);
  assert.match(page, /for book in site.data.photography_publications/);
  assert.match(page, /book.role == '個人攝影作品書'/);
  assert.equal((page.match(/我怎麼知道/g) || []).length, 3);
});

test('七張卡依工作篩選，數位攝影作品可以同時列在攝影與發行', () => {
  const [book, ...others] = [...page.matchAll(/data-ur-kind="([^"]+)"/g)].map(m => m[1]);
  const cards = [...books.map(() => book), ...others];
  assert.deepEqual(['all', 'photo', 'issue', 'cast'].map(filter =>
    cards.filter(k => matches(k, filter)).length), [7, 6, 1, 1]);
  assert.deepEqual(cards.filter(k => matches(k, 'issue')), ['photo issue']);
});

test('修改猜測不重複計分，清空後可重猜', () => {
  const guesses = [];
  assert.deepEqual(tally(answers, guesses), { total: 5, tried: 0, correct: 0, solo: 3 });
  guesses[3] = 'solo';
  assert.equal(tally(answers, guesses).correct, 0);
  guesses[3] = 'team';
  assert.deepEqual(tally(answers, guesses), { total: 5, tried: 1, correct: 1, solo: 3 });
  assert.equal(tally(answers, answers).correct, 5);
});

test('無腳本仍能看原圖、出處、兩張選片和提示詞', () => {
  const paths = [...books.map(b => b.match(/^  image: \/(.*)$/m)[1].trim()),
    ...[...page.matchAll(/<img src="{{ '\/([^']+)'/g)].map(m => m[1])];
  assert.equal(new Set(paths).size, 9);
  for (const path of paths) assert.ok(readFileSync(new URL('../' + path, import.meta.url)).length > 0, path);
  for (const id of ['try','compare','prompt','ur-copy-text']) assert.ok(page.includes('id="' + id + '"'));
  assert.match(page, /兩顆黑色點眉/);
  assert.match(page, /一個金色光環/);
  assert.match(read('nft/uniform-clonex/lore/index.html'), /id="clonex-17474"/);
  assert.match(read('nft/oursong/index.html'), /id="archive"/);
  assert.match(read('nft/uniform-clonex/reroll/index.html'), /id="beats"/);
});
