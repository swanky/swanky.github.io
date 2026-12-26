// 首頁「三步讀圖」：旁邊那張圖亮哪裡、說什麼，都要和引擎算出來的結果一致
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.Astronomy = createRequire(import.meta.url)('../../assets/vendor/astronomy-engine/astronomy.browser.min.js');
const { computeChart } = await import('../../assets/js/human-design/hd-engine.js');
const { topic, answer } = await import('../../assets/js/human-design/hd-read.js');
const { TYPES, AUTHORITIES } = await import('../../assets/js/human-design/hd-data-texts.js');

const KEYS = ['all', 'type', 'strategy', 'authority', 'defined', 'centers', 'channels', 'definition', 'profile', 'cross', 'notself', 'signature'];
const charts = [];
for (let i = 0; i < 160; i++) charts.push(computeChart({ year: 1940 + (i * 7) % 80, month: 1 + (i * 5) % 12, day: 1 + (i * 11) % 28, hour: (i * 13) % 24, minute: (i * 17) % 60, tz: 'Asia/Taipei' }));

test('每一段都有說明，亮起來的中心和通道都存在，沒有空字串或 undefined', () => {
  for (const c of charts) for (const k of KEYS) {
    const t = topic(k, c, '某一刻'); assert.ok(t.say.length > 8 && !/undefined|null|NaN/.test(t.say), `${k}：${t.say}`);
    for (const ch of t.channels || []) assert.ok(c.definedChannels.includes(ch));
    if (k !== 'all' && k !== 'defined') assert.ok(!/undefined|NaN/.test(answer(k, c)), k);
  }
});

test('類型：喉嚨有沒有連到動力中心的說法，和引擎的判定相同', () => {
  const seen = new Set();
  for (const c of charts) {
    const { say, centers, channels } = topic('type', c, ''); seen.add(c.type);
    assert.ok(say.includes(`「${TYPES[c.type].nameZh}」`));
    if (c.type === 'reflector') continue;
    assert.equal(/喉嚨連到了動力中心/.test(say), c.motorToThroat, say);
    assert.equal(/薦骨中心有顏色/.test(say), c.definedCenters.includes('sacral'), say);
    if (c.motorToThroat && channels.length) assert.ok(centers.includes('throat'));
  }
  assert.ok(seen.size >= 4, `抽到的類型太少：${[...seen]}`);
});

test('權威、定義、人生角色的說法和答案一致', () => {
  for (const c of charts) {
    assert.ok(topic('authority', c, '').say.includes(AUTHORITIES[c.authority].nameZh));
    assert.ok(topic('definition', c, '').say.includes(answer('definition', c)));
    assert.equal((topic('definition', c, '').groups || []).length, { none: 0, single: 1, split: 2, triple: 3, quadruple: 4 }[c.definition]);
    assert.ok(topic('profile', c, '').say.includes(c.profile) && answer('profile', c).startsWith(c.profile));
  }
});
