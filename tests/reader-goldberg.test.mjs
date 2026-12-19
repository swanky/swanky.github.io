import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {beatSpacing, difference, reading} from '../assets/js/reader-goldberg.js';

test('聽感可以留白，秒數檢查兩首各自長度及精度', () => {
  assert.equal(reading(' ', 113).error, '');
  assert.equal(reading(' ', 113).ticks, undefined);
  for (const bad of ['0', '-1', '22.55', '1:23', '1e2', '113.1', 'Infinity']) {
    assert.ok(reading(bad, 113).error, bad);
  }
  assert.equal(reading('113', 113).ticks, 1130);
  assert.equal(reading('186', 186).ticks, 1860);
  assert.equal(reading('12．3', 186).ticks, 123);
});

test('兩筆停頓比較不把空白當零，也不因十進位秒數留下誤差', () => {
  const a = reading('12.1', 113);
  const b = reading('16.4', 186);
  assert.match(difference(a,b), /甲比乙早 4\.3 秒/);
  assert.match(difference(b,a), /乙比甲早 4\.3 秒/);
  assert.match(difference(a,a), /相同/);
  assert.match(difference(a,reading('', 186)), /兩張都/);
  assert.match(difference(a,reading('abc', 186)), /更正/);
});

test('五次敲擊有四段間隔，三拍與兩拍總時長相同', () => {
  const [two, three] = beatSpacing([100, 740, 1280, 1900, 2500]);
  assert.equal(two, 0.6);
  assert.equal(three.toFixed(2), '0.40');
  assert.ok(Math.abs(two*2 - three*3) < 1e-8);
  assert.equal(beatSpacing([0,300,600,900]), null);
  assert.equal(beatSpacing([0,0,100,200,300]), null);
});

test('錄音只連到發行頁，揭曉與訪談在無腳本時仍可讀', () => {
  const html = readFileSync('_includes/reader-scenes/goldberg.html', 'utf8');
  assert.doesNotMatch(html, /<(?:audio|iframe|video)\b/i);
  assert.match(html, /Yg8kCE7tsGQ,TtMaNVz3b3o/);
  assert.match(html, /<details id="rg-reveal"[\s\S]*?1955 年[\s\S]*?1981 年[\s\S]*?<\/details>/);
  assert.match(html, /Vol7No1Spring2001sm\.pdf#page=17/);
});
