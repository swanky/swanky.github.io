// 通用每回白話導讀（_data/book_guides/<book>.json）的機械檢查；規則見 tools/check_book_guides.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { checkGuides } from '../tools/check_book_guides.mjs';

const file = new URL('../_data/book_guides/shuihu.json', import.meta.url);

test('水滸傳每回導讀通過機械檢查（段落編號、人名在原文、禁詞、原文雜湊）', { skip: !existsSync(file) }, () => {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const entries = data['gutenberg-23863'];
  assert.ok(entries && Object.keys(entries).length > 0, '資料檔沒有 gutenberg-23863 版本');
  assert.deepEqual(checkGuides('shuihu', entries), []);
});
