import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compareLooks, secondsBetween } from '../assets/js/reader-gaze.js';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('猜想可以不變、改變、跳著選，或保留不確定', () => {
  assert.match(compareLooks('wait', 'wait'), /兩次都選「在等人」/);
  assert.match(compareLooks('notice', 'unsure'), /第一次你選「剛發現了什麼」，現在選「還看不出來」/);
  assert.match(compareLooks(undefined, 'notice'), /回到第一步/);
  assert.doesNotMatch(compareLooks('wait', undefined), /undefined/);
});

test('計時只取兩次按鍵間隔，以秒顯示到小數一位', () => {
  assert.equal(secondsBetween(0, 0), '0.0');
  assert.equal(secondsBetween(310, 2881), '2.6');
});

test('第三步揭開原圖題名與圖說，第一步不洩題', () => {
  const page = read('photography/gaze-reader/index.html');
  const scene = read('_includes/reader-scenes/gaze.html');
  const book = JSON.parse(read('_data/swanky_ji_open_worlds.json'));
  const photo = book.photos.find(p => p.order === 14);
  const [before, reveal] = scene.split('<details class="gaze-title">');
  // The gallery preview paths are excluded from Pages. The reader ships its own identical copy.
  const cover = page.match(/^og_image: (.+)$/m)[1];
  assert.ok(cover.startsWith('/assets/img/readers/'));
  const image = path => readFileSync(new URL('..' + path, import.meta.url));
  assert.ok(image(cover).equals(image(photo.preview)));
  assert.ok(!(page + before).includes(photo.title));
  assert.ok(reveal.includes(photo.title) && reveal.includes(photo.caption));
  assert.ok(reveal.includes('/photography/swanky-ji-open-worlds/#photo-14'));
});
