import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeChart } from '../../assets/js/human-design/hd-engine.js';
import { _injectAstronomy } from '../../assets/js/core/core-astro.js';

const require = createRequire(import.meta.url);
_injectAstronomy(require('../../assets/vendor/astronomy-engine/astronomy.browser.min.js'));
const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const sample = JSON.parse(read('_data/hd_sample_report.json'));
const page = read('human-design/sample-report/index.html');
const chart = (() => {
  const [year, month, day] = sample.birth.date.split('-').map(Number);
  const [hour, minute] = sample.birth.time.split(':').map(Number);
  return computeChart({ year, month, day, hour, minute, tz: 'Asia/Taipei' });
})();

test('示範報告的圖與「圖上依據」都對得上排盤引擎', () => {
  assert.deepEqual([chart.type, chart.authority, chart.profile, chart.definition], ['mg', 'sacral', '3/6', 'single']);
  assert.deepEqual([sample.type, sample.authority, sample.profile], ['顯示生產者', '薦骨型權威', '3/6']);
  assert.deepEqual([...chart.definedCenters].sort(), ['ajna', 'g', 'head', 'sacral', 'throat']);
  const channels = chart.definedChannels.map((c) => c.id).sort();
  assert.deepEqual(channels, ['13-33', '2-14', '23-43', '47-64']);
  const cited = [...JSON.stringify(sample.deep).matchAll(/通道 ([\d-]+)(?: 與 ([\d-]+))?/g)].flatMap((m) => [m[1], m[2]]).filter(Boolean);
  assert.deepEqual([...new Set(cited)].sort(), channels, '內文引用的通道要剛好是圖上的四條');
  const suns = sample.deep.sections.map((s) => s.basis).join().match(/個性太陽 (\d+)\.(\d) 與設計太陽 (\d+)\.(\d)/);
  assert.deepEqual(suns.slice(1).map(Number), [29, 3, 8, 6]);
});

test('示範頁標明虛構、原頁圖都在、每段解讀都有對應的亮圖', () => {
  assert.match(page, /是虛構人物/);
  for (const p of sample.pages) for (const suffix of ['', '-s']) assert.ok(existsSync(join(ROOT, `assets/img/human-design/sample-report/${p.file}${suffix}.webp`)), p.file);
  assert.equal(sample.pages.filter((p) => p.title.startsWith('12　')).length, sample.deep_pages);
  const lights = read('_includes/human-design/sample-chart.svg').match(/data-light="\d"/g);
  assert.equal(lights.length, sample.deep.sections.length + 1);
  assert.equal(sample.deep.days.length, 7);
});

test('示範頁的價格、交付天數與製作方式和申請頁一致', () => {
  const offer = read('human-design/index.html');
  const price = offer.match(/class="hd-offer-price">(NT\$[\d,]+)/)[1];
  assert.deepEqual(page.match(/NT\$[\d,]+/g), [price]);
  for (const text of [page, offer]) { assert.match(text, /3 個工作天/); assert.match(text, /AI 輔助生成、人工校稿/); }
});
