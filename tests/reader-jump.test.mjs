import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compareJobs, readWall } from '../assets/js/reader-jump.js';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('蝴蝶訪談只確認翅膀設計，動作與取景不算答對或答錯', () => {
  assert.match(compareJobs([]), /先看訪談/);
  assert.match(compareJobs(['兩人一起']), /翅膀這題和訪談相符/);
  assert.match(compareJobs(['樊潔兮', '兩人一起', '柯錫杰']), /只明說了誰設計翅膀/);
  const text = compareJobs([undefined, '樊潔兮', '兩人一起']);
  assert.match(text, /姿勢選了「樊潔兮」/);
  assert.match(text, /取景選了「兩人一起」/);
  assert.doesNotMatch(text, /相符|答對|答錯/);
});

test('三次取景對照同一幅舞蹈影像，分別看見兩個、一個和零個影子頭部', () => {
  const page = read('photography/jump-reader/index.html');
  const scene = read('_includes/reader-scenes/jump.html');
  const book = JSON.parse(read('_data/swanky_ji_dance_before_stillness.json'));
  const photo = book.photos.find(p => p.order === 28);
  // The gallery preview paths are excluded from Pages. The reader ships its own identical copy.
  const cover = page.match(/^og_image: (.+)$/m)[1];
  assert.ok(cover.startsWith('/assets/img/readers/'));
  const image = path => readFileSync(new URL('..' + path, import.meta.url));
  assert.ok(image(cover).equals(image(photo.preview)));
  assert.ok(scene.includes('/photography/swanky-ji-dance-before-stillness/#photo-28'));
  for (const [value, text] of [['wide', '兩道'], ['left', '一道'], ['center', '看不見影子的頭']]) {
    assert.ok(scene.includes('name="wall" value="' + value + '"'));
    assert.ok(readWall(value).includes(text));
  }
});
