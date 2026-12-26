import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeChart, computeChartSamples, computeChartUncertainty } from '../../assets/js/human-design/hd-engine.js';
import { hdBriefData } from '../../assets/js/human-design/hd-brief.js';
import { buildAiBrief } from '../../assets/js/core/core-ai-brief.js';

const today = '2026-12-26';
const chart = computeChart({ year: 1990, month: 6, day: 15, hour: 14, minute: 30, tz: 'Asia/Taipei' });

test('人類圖提問：含類型、權威、中心、通道、行星表和四年資料', () => {
  const md = buildAiBrief(hdBriefData(chart, { name: '小明', cityLabel: '台北', today }), { topics: ['career'], today, age: 36 });
  for (const s of ['人類圖', '類型：', '內在權威：', '人生角色：', '九大中心', '有定義的通道', '個性（黑）', '小明', '1990-06-15 14:30', '策略和內在權威', '### 2026 年', '### 2029 年', '暫時接通的通道', '人類圖沒有流年']) assert.ok(md.includes(s), s);
  assert.ok(!/undefined|NaN|\[object/.test(md));
});

test('人類圖提問：不附上生日與稱呼', () => {
  const md = buildAiBrief(hdBriefData(chart, { name: '小明', hidePersonal: true, today }), { today, age: 36, hide: true });
  assert.ok(!md.includes('小明') && !md.includes('1990-06-15') && !md.includes('36 歲'));
});

test('人類圖提問：不知道時間就把幾個時刻的比較附上，類型會變時請 AI 分情況說', () => {
  const born = { year: 1990, month: 6, day: 15, hour: 12, minute: 0, tz: 'Asia/Taipei' }; const { primary, stability } = computeChartSamples(born); assert.ok(!stability.type.stable);
  const md = buildAiBrief(hdBriefData(primary, { name: '小明', timeUnknown: true, stability, today }), { today, age: 36 });
  for (const s of ['## 出生時間不確定：同一天的 0、6、12、18、24 點各排一次', '以上照中午 12 點排', '講到怎麼做決定的時候請分情況說', '只有某些時刻才有的是']) assert.ok(md.includes(s), s);
  for (const t of stability.type.values) assert.ok(md.includes('可能是') && md.includes(t === 'projector' ? '投射者' : t === 'mg' ? '顯示生產者' : '')); assert.ok(!md.includes('當主軸') && !/undefined|NaN|\[object/.test(md));
  // 前後 30 分鐘都一樣的盤不加這一段
  const near = computeChartUncertainty({ ...born, hour: 14, minute: 30 }, 15); const same = ['type', 'authority', 'profile', 'definition', 'channels'].every((k) => near.stability[k].stable);
  assert.equal(buildAiBrief(hdBriefData(near.primary, { stability: near.stability, today }), { today }).includes('出生時間可能差 15 分鐘'), !same);
});

test('人類圖提問：時間不確定時提醒', () => {
  assert.ok(buildAiBrief(hdBriefData(chart, { timeUnknown: true, today }), { today }).includes('出生時間不確定'));
});
