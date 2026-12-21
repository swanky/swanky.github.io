import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compareEntries, worksheet } from '../assets/js/taiwan-settlement.js';

const read = name => readFileSync(name, 'utf8');
const route = '/technical/rwa/taiwan-settlement/';
const page = read('technical/rwa/taiwan-settlement/index.html');

test('核對申購紀錄時，交易編號、待確認和已撤銷分開判斷', () => {
  const outcomes = {
    done:    ['paired', 'conflict', 'pending'],
    void:    ['conflict', 'cancelled', 'pending'],
    unknown: ['pending', 'pending', 'pending']
  };
  for (const [payment, row] of Object.entries(outcomes)) {
    for (const [i, gold] of ['done', 'void', 'unknown'].entries()) {
      assert.equal(compareEntries(payment, gold, true), row[i]);
      assert.equal(compareEntries(payment, gold, false), 'unmatched');
    }
  }
  assert.equal(compareEntries('done', undefined, true), 'pending');
  assert.equal(compareEntries('done', 'done', undefined), 'unmatched');
});

test('下載表涵蓋 18 組不同輸入，和網頁判斷一致', () => {
  const rows = worksheet().trim().split('\r\n').map(row => row.split(','));
  assert.equal(rows.length, 19);
  assert.ok(rows.every(row => row.length === 7));
  rows.shift();
  assert.equal(new Set(rows.map(row => row.slice(1, 5).join('|'))).size, 18);
  assert.equal(rows.filter(r => r[5].includes('疑似單邊')).length, 2);
  assert.equal(rows.filter(r => r[5].includes('兩邊都記為完成')).length, 1);
  assert.ok(rows.filter(r => r[3] === 'B').every(r => r[5] === '不能配成一筆'));
});

test('專戶同期間日均餘額與圖上分項分開計算，保留一億元差額', () => {
  const chart = [...page.matchAll(/<span>(202[56]) 年 1–10 月<\/span><b>([\d,]+)<\/b>/g)];
  const sums = chart.map(m => Number(m[2].replace(',', '')));
  assert.deepEqual(sums, [5301, 6683]);
  const [old, current] = sums;
  assert.equal(current, 2795 + 3888);
  assert.equal(old - (2321 + 2979), 1);
  assert.ok(page.includes((current - old).toLocaleString('en-US') + ' 億元'));
  assert.ok(page.includes(((current / old - 1) * 100).toFixed(1) + '%'));
  assert.match(page, /沒有公布實際轉換金額或比例/);
});

test('系列、教材、知識庫都能回到案例，頁內連結和檢索摘要保持一致', () => {
  for (const [, target] of page.matchAll(/href="#([a-z-]+)"/g))
    assert.equal(page.split('id="' + target + '"').length, 2, target);
  for (const name of ['technical/rwa/index.html', '_web3_wiki/rwa.md', '_web3_wiki/settlement.md',
    'education/crypto/learn/rwa-prediction-web3/tokenize/index.html']) {
    assert.ok(read(name).includes(route), name);
  }
  const description = page.match(/^description: (.*)$/m)[1];
  assert.ok(read('llms.txt').includes(route + '): ' + description));
});

test('央行頁碼提示和備援都指向可閱讀的來源頁', () => {
  const js = read('assets/js/taiwan-settlement.js');
  const refs = [...page.matchAll(/<a ([^>]+)>([^<]+)<\/a>/g)].filter(([, attrs]) => attrs.includes('data-doc='));
  assert.equal(refs.length, 23);
  for (const [, attrs, label] of refs) {
    const [, doc, num] = attrs.match(/data-doc="(slides|speech)" data-page="(\d+)"/);
    assert.ok(attrs.includes('href="{{ cbc }}"') && attrs.includes('noreferrer'), label);
    if (/簡報|演講詞/.test(label)) assert.ok(label.includes(doc === 'slides' ? '簡報' : '演講詞'), label);
    if (label.includes('第')) assert.equal(label.match(/第 *(\d+)/)[1], num, label);
    else assert.deepEqual([doc, num, label], ['speech', '5', '央行稱這個特性為「貨幣的單一性」']);
    assert.ok(js.split(doc + ': {')[1].split('}')[0].includes(' ' + num + ': '), label);
  }
  assert.ok(page.includes('cp-303-195310-482ff-1.html') && page.includes('cp-302-195309-35210-1.html'));
  assert.doesNotMatch(page, /dl-23023|sources\/(slides|speech)\.pdf|taiwan-settlement\.zip/);
});
