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

const chart = name => read('assets/img/agent-lab-score/' + name + '.svg');
const archive = name => read('assets/img/technical/taiwan-election-polymarket-scorecard/' + name + '.svg');
const series = parseYamlSequence(read('_data/agent_lab_series.yml'));
const article = read('_posts/2026-11-29-taiwan-election-polymarket-scorecard.md');

test('三題未中占市場總失分的 67.6%，固定估計調整後仍以未捨入的失分為分母', () => {
  const missed = rows.filter(row => !row.result).reduce((total, row) => total + row.price ** 2, 0);
  assert.equal(missed, 163812500);
  assert.equal((100 * missed / 242189300).toFixed(1), '67.6');
  for (const [p, pct] of [[0,'0.0'], [50,'13.6'], [80,'71.6'], [100,'100.0']]) {
    assert.equal((100 * compareForecasts(rows, p).fixedMissShare).toFixed(1), pct);
  }
});

test('四張選舉圖都有獨立錨點與圖片；地圖沿用原圖界線和三組票差', () => {
  const html = read('_includes/agent-lab-score.html');
  for (const id of ['map','scorecard','brier','election-night']) {
    assert.equal(html.split('id="diagram-' + id + '"').length, 2);
    assert.ok(html.includes('/assets/img/agent-lab-score/' + id + '.svg'));
    assert.match(chart(id), /<title\b/);
    assert.match(chart(id), /<desc\b/);
  }
  const outlines = svg => [...svg.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(([, path]) => path);
  const old = outlines(archive('taiwan-map'));
  assert.deepEqual(outlines(chart('map')).slice(0, 20), old.slice(0, 20));
  const misses = outlines(chart('map').split('\n').filter(line => line.includes('#B44B2E')).join(''));
  // 原圖給雲林描邊時只取本島上的輪廓，其餘四個小區塊仍包含在完整縣界中。
  assert.equal(misses.length, 3);
  for (const path of old.slice(20, 23)) assert.ok(misses.some(outline => outline.includes(path)));
  for (const row of data.filter(row => row.pick !== row.winner)) {
    const tr = article.split('<!-- AUTO:full22 -->')[1].split('<tr><td>' + row.area + '</td>')[1].split('</tr>')[0];
    const cells = [...tr.matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(([, value]) => value);
    const line = chart('map').split('\n').find(line => line.includes('>' + row.area + '<') && line.includes('translate'));
    for (const index of [1, 3, 4]) assert.ok(line.includes('>' + cells[index] + '<'), row.area);
  }
});

test('市場價格、失分兩圖各自排序，保留 22 個原始數值、條長與顏色', () => {
  for (const id of ['scorecard','brier']) {
    const actual = [...chart(id).matchAll(/<g transform="translate[^>]*><text[^>]*>(.*?)<\/text><rect[^>]* width="([^"]+)"[^>]* fill="([^"]+)"\/><text[^>]*>(.*?)<\/text>/g)];
    const expected = data.map(({ area, price, pick, winner }) => {
      const result = pick === winner;
      const loss = (price - (result ? 10000 : 0)) ** 2;
      return { area, result, value: id === 'brier' ? loss / 1e8 : price / 10000,
        label: id === 'brier' ? (Math.round(loss / 10000) / 10000).toFixed(4) : price / 100 + '%' };
    }).sort((a,b) => b.value - a.value);
    assert.equal(actual.length, 22);
    actual.forEach(([, area, width, color, label], i) => {
      const item = expected[i];
      assert.equal(area, item.area);
      assert.equal(color, item.result ? '#218276' : '#B44B2E', area);
      assert.equal(label, item.label, area);
      assert.ok(Math.abs(Number(width) - 200 * item.value / (id === 'brier' ? .7 : 1)) < .00001, area);
    });
  }
});

test('開票夜保留原圖 87 個取樣點，九個時間的讀值只採原文有記載的精度', () => {
  const lines = svg => [...svg.matchAll(/<polyline\b[^>]*points="([^"]+)"/g)].map(([, points]) => points.split(' '));
  const values = lines(chart('election-night'));
  assert.deepEqual(values, lines(archive('election-night')));
  assert.deepEqual(values.map(points => points.length), [28, 28, 31]);
  const section = article.split('{#night}')[1].split('{#volume}')[0];
  assert.deepEqual(series.map(row => row.time), ['16:00','16:20','16:40','17:00','18:40','20:00','21:40','22:00','22:40']);
  assert.equal(section.split('到結案前，每一筆都低於一成').length - 1, 2);
  for (const row of series) {
    const [h, m] = row.time.split(':').map(Number);
    const i = (h - 16) * 3 + m / 20;
    [row.taichung, row.taipei, row.yunlin].forEach((value, j) => {
      const [, y] = values[j][i].split(',').map(Number);
      if (j < 2 && i > 3) {
        assert.equal(value, '低於 10%');
        assert.ok(y > 445);
      } else {
        assert.ok(section.includes(value));
        // 原文 22:00 的 19% 只報至整數，繪圖座標則四捨五入至 0.1。
        const tolerance = value.includes('.') ? .05 : .5;
        assert.ok(Math.abs((480 - y) / 3.5 - parseFloat(value)) <= tolerance + .05 / 3.5, row.time);
      }
    });
  }
});
