import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newTrial, nextCheck, trialStep } from '../assets/js/reader-coding.js';

const run = (...actions) => actions.reduce(trialStep, newTrial());

test('兩場都能開不代表月份正確，換網址後舊結果失效', () => {
  assert.equal(run(10).preview, 11);
  const wrong = run(10, 11);
  assert.equal(wrong.preview, 10);
  assert.match(nextCheck(wrong), /兩個月對調/);
  const revised = trialStep(wrong, 'swap');
  assert.equal(revised.revision, 2);
  assert.deepEqual(revised.opened, {});
  assert.equal(revised.preview, null);
  assert.equal(run('swap', 11).preview, 11);
  assert.match(nextCheck(run('swap', 10, 11)), /再試試十月場額滿/);
});

test('額滿時不能打開十月場，十一月場仍可驗，取消額滿後可補驗', () => {
  const full = run('full', 'swap', 11);
  assert.equal(full.preview, 11);
  assert.deepEqual(trialStep(full, 10), full);
  assert.match(nextCheck(full), /取消十月場額滿/);
  const done = run('full', 'swap', 11, 'full', 10);
  assert.deepEqual(done.opened, {10:10, 11:11});
  assert.match(nextCheck(done), /兩個標題都對，也試過額滿/);
  assert.deepEqual(trialStep(done, 'reset'), newTrial());
});

test('再調回去能重現錯誤，重複點擊同一場不會通過兩場', () => {
  assert.match(nextCheck(run('swap', 10, 10)), /十一月場/);
  assert.equal(run('swap', 'swap', 11).preview, 10);
});

test('文字版可核對兩邊的錯誤標題，沒有報名送出入口，研究數字指向第三版原文', () => {
  const html = readFileSync(new URL('../_includes/reader-scenes/coding.html', import.meta.url), 'utf8');
  assert.match(html, /打開十月場的模擬連結[\s\S]*?十一月場報名表/);
  assert.match(html, /打開十一月場的模擬連結[\s\S]*?十月場報名表/);
  assert.doesNotMatch(html, /<form\b|type="submit"/);
  assert.match(html, /2601\.20245v3#page=9/);
  assert.match(html, /滿分 27 分。.*平均.*4\.15 分/);
});
