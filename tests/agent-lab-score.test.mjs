import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { compareForecasts } from '../assets/js/agent-lab-score.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = parseYamlSequence(read('_data/agent_lab_scores.yml'));
const rows = data.map(({ price, pick, winner }) => ({ price, result: Number(pick === winner) }));

test('22 個縣市各計一次，逐列核對原專欄的名單、價格、第一名與失分', () => {
  const article = read('_posts/2026-11-29-taiwan-election-polymarket-scorecard.md');
  const table = article.split('<!-- AUTO:full22 -->')[1].split('<!-- /AUTO:full22 -->')[0];
  const original = [...table.matchAll(/<tr>(.*?)<\/tr>/gs)]
    .map(([, tr]) => [...tr.matchAll(/<td\b[^>]*>(.*?)<\/td>/gs)].map(([, value]) => value.trim()))
    .filter(cells => cells.length);
  assert.equal(original.length, 22);
  assert.equal(data.length, 22);
  assert.equal(new Set(data.map(row => row.area)).size, 22);
  for (const [area, pick, percent, winner, , , loss] of original) {
    const price = Math.round(Number(percent.replace('%', '')) * 100);
    assert.deepEqual(data.find(row => row.area === area), { area, pick, price, winner }, area);
    const single = compareForecasts([{ price, result: Number(pick === winner) }], 80);
    assert.equal(single.market.toFixed(4), loss, area);
  }
});

test('先加總未捨入的平方誤差，最後才把平均四捨五入到四位', () => {
  const scores = compareForecasts(rows, 80);
  assert.equal(scores.hits, 19);
  assert.equal(scores.misses, 3);
  assert.equal(scores.market, 242189300 / (22 * 100000000));
  assert.equal(scores.market.toFixed(4), '0.1101');
  assert.equal(scores.fixed.toFixed(4), '0.1218');
  assert.equal(scores.hitLoss, 0.04);
  assert.equal(scores.missLoss, 0.64);
  assert.equal(scores.missLoss / scores.hitLoss, 16);
  assert.deepEqual(data.filter(row => row.winner !== row.pick).map(row => row.area).sort(),
    ['雲林縣', '台中市', '新北市'].sort());
});

test('機率跨過五成也不換名單，逐一驗證 0% 到 100% 的固定信心分數', () => {
  const initial = compareForecasts(rows, 80);
  for (let confidence = 0; confidence <= 100; confidence++) {
    const scores = compareForecasts(rows, confidence);
    assert.equal(scores.hits, initial.hits);
    assert.equal(scores.market, initial.market);
    const raw = rows.map(({ result }) => (confidence / 100 - result) ** 2);
    const expected = raw.reduce((sum, loss) => sum + loss, 0) / rows.length;
    assert.ok(Math.abs(scores.fixed - expected) < 1e-12, confidence + '%');
  }
  assert.equal(compareForecasts(rows, 0).fixed, 19 / 22);
  assert.equal(compareForecasts(rows, 50).fixed, 0.25);
  assert.equal(compareForecasts(rows, 100).fixed, 3 / 22);
});

test('空白資料、錯誤單位與無效結果不算入分數', () => {
  assert.throws(() => compareForecasts([], 80), RangeError);
  for (const p of [-1, 0.8, 101, NaN]) {
    assert.throws(() => compareForecasts(rows, p), RangeError);
  }
  for (const row of [{ price: 10001, result: 1 }, { price: 8200, result: 2 }, { result: 0 }]) {
    assert.throws(() => compareForecasts([row], 80), RangeError);
  }
});
