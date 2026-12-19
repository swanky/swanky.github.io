import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assessGuess, describeGuess } from '../assets/js/reader-vision.js';

const html = readFileSync(new URL('../_includes/reader-scenes/vision.html', import.meta.url), 'utf8');
const ranked = [...html.matchAll(/<li>([^<]+)<\/li>/g)].map(m => m[1]);

test('視覺讀本：前五名含第三名，沒有改變排名', () => {
  assert.equal(ranked.length, 5);
  assert.deepEqual(assessGuess(ranked, '自行車', 1), {position:3, hit:false});
  assert.deepEqual(assessGuess(ranked, '自行車', 5), {position:3, hit:true});
  assert.match(describeGuess(ranked, '自行車', 5), /第 3 名。看前五名，這次算對/);
});

test('視覺讀本：首位、第五位及榜外的計分邊界', () => {
  for (const k of [1,5]) {
    assert.equal(assessGuess(ranked, '樹', k).hit, true);
    assert.equal(assessGuess(ranked, '人物', k).hit, false);
    assert.equal(assessGuess(ranked, ranked[4], k).hit, k === 5);
  }
  assert.match(describeGuess(ranked, '人物', 5), /不在前五名.*算錯/);
});

test('視覺讀本：停用程式仍有三道練習、圖說、計分解釋及論文出處', () => {
  for (const id of ['try','rank','match','papers']) assert.ok(html.includes('id="'+id+'"'));
  for (const [,id] of html.matchAll(/href="#(rv-[^"]+)"/g)) assert.ok(html.includes('id="'+id+'"'));
  assert.match(html, /<noscript>.*只看第一名.*前五名/);
  assert.match(html, /<noscript>.*目的地/);
  assert.match(html, /模擬排名/);
  assert.match(html, /沒有跑 CLIP/);
  assert.equal([...html.matchAll(/href="https:\/\/[^"]+\.pdf"/g)].length,3);
  const file = html.match(/src="{{ '(\/assets\/[^']+\.jpg)'/)[1];
  assert.ok(readFileSync(new URL('..'+file, import.meta.url)).length > 0);
});
