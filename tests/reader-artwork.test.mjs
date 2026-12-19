import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { updateExhibit, exhibitNote } from '../assets/js/reader-artwork.js';

const initial = {moves: 0, edits: 0};

test('網路藝廊搬兩次網址、換一次畫面，兩筆紀錄分開計算', () => {
  const moved = ['move', 'move'].reduce(updateExhibit, initial);
  assert.deepEqual(moved, {moves: 2, edits: 0});
  assert.deepEqual(updateExhibit(moved, 'edit'), {moves: 2, edits: 1});
  assert.deepEqual(moved, {moves: 2, edits: 0});
});

test('原址切回第一張也計次，兩種方向都能達到相差三次，重來會歸零', () => {
  const sameImage = ['edit', 'edit'].reduce(updateExhibit, initial);
  assert.deepEqual(sameImage, {moves: 0, edits: 2});
  for (const action of ['edit', 'move']) {
    const state = Array(3).fill(action).reduce(updateExhibit, initial);
    assert.match(exhibitNote(state), /差三次/);
    assert.deepEqual(updateExhibit(state, 'reset'), initial);
  }
});

test('三份證據可直接展開，照片和插圖在本機，持有地址與展覽證據分開', () => {
  const html = readFileSync(new URL('../_includes/reader-scenes/artwork.html', import.meta.url), 'utf8');
  assert.equal(html.match(/<details name="art-record">/g).length, 3);
  for (const note of ['鄭樂天', 'remote access', 'ownerOf', 'tokenURI', '/nft/oursong/', '第 06 號']) {
    assert.ok(html.includes(note));
  }
  const paths = Array.from(html.matchAll(/<img src="{{ '(.*?)' \| relative_url }}"/g), m => m[1]);
  assert.equal(paths.length, 4);
  for (const path of paths) assert.ok(readFileSync(new URL('..' + path, import.meta.url)).length);
});
