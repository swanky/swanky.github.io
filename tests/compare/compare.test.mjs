// compare.test.mjs — 四套地圖對照。虛構出生資料（不使用站主或任何真人資料）。
import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { _injectIztro } from '../../assets/js/ziwei/ziwei-engine.js';
import { computeAll, compareDimensions, verdictOf, keyFacts, compareBriefData, workTopic, palaceStars, DIMENSIONS } from '../../assets/js/compare/compare-core.js';
import { buildAiBrief } from '../../assets/js/core/core-ai-brief.js';
import { hdOutlook } from '../../assets/js/human-design/hd-outlook.js';

globalThis.self = globalThis.self || globalThis;
const require = createRequire(import.meta.url);
_injectIztro(require('../../assets/vendor/iztro/iztro.min.js'));

const city = { zh: '台北市', tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 };
const birth = { y: 1990, mo: 6, d: 15, h: 14, mi: 30, gender: 'female', city, name: '小明', refDate: '2026-11-21' };
const r = computeAll(birth);

test('四套系統都算得出來', () => {
  assert.ok(r.hd.type && r.astro.points.asc && r.bazi.chart.pillars.day && r.ziwei.palaces.length === 12);
  const f = keyFacts(r);
  for (const k of ['hd', 'astro', 'bazi', 'ziwei']) assert.equal(f[k].length, 3);
  assert.ok(!JSON.stringify(f).includes('undefined'));
});

test('判定規則看票數：一致／多數／分歧／線索不夠', () => {
  const P = { a: '主動', b: '觀察' };
  const v = (...ps) => verdictOf(ps.map((pole) => ({ pole })), P);
  assert.equal(v('a', 'a', null).kind, 'agree');
  assert.equal(v('a', 'a', 'a', 'a').label, '說法一致：4 套都偏「主動」');
  const lean = v('a', 'a', 'a', 'b');
  assert.equal(lean.kind, 'lean');
  assert.equal(lean.label, '多數偏「主動」（3 套對 1 套）');
  assert.equal(v('a', 'a', 'b', 'b').label, '說法分歧（2 套對 2 套）');
  assert.equal(v('b', 'b', 'a', null).pole, 'b');
  assert.equal(v('a', 'b').kind, 'split');
  assert.equal(v('a', 'a', 'b', 'b').kind, 'split');
  assert.equal(v('a', null, null).kind, 'weak');
  assert.equal(v(null, null, null, null).label, '線索不夠，先不下結論');
});

const initiative = DIMENSIONS.find((d) => d.id === 'initiative').read;

test('行動起點：只有顯示者算主動，顯示生產者與生產者都歸觀察', () => {
  const fake = (type) => ({ hd: { type } });
  assert.equal(initiative.hd(fake('manifestor')).pole, 'a');
  assert.equal(initiative.hd(fake('mg')).pole, 'b');
  assert.match(initiative.hd(fake('mg')).basis, /先等回應/);
  assert.equal(initiative.hd(fake('generator')).pole, 'b');
  assert.equal(initiative.hd(fake('projector')).pole, 'b');
});

test('行動起點：星座火風門檻邊界（5 主動、2 觀察、3～4 不歸類）', () => {
  const ids = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
  const astro = (n) => ({ astro: { points: Object.fromEntries(ids.map((id, i) => [id, { element: i < n ? '火' : '土' }])) } });
  assert.equal(initiative.astro(astro(5)).pole, 'a');
  assert.equal(initiative.astro(astro(4)).pole, null);
  assert.equal(initiative.astro(astro(3)).pole, null);
  assert.equal(initiative.astro(astro(2)).pole, 'b');
});

test('紫微空宮借對宮', () => {
  const chart = { palaces: Array.from({ length: 12 }, (_, i) => ({ index: i, name: `p${i}`, major: i === 8 ? [{ name: '七殺' }] : [] })) };
  const res = palaceStars(chart, chart.palaces[2]);
  assert.deepEqual(res.stars, ['七殺']);
  assert.equal(res.borrowed, true);
  assert.equal(initiative.ziwei({ ziwei: { palaces: chart.palaces.map((p) => ({ ...p, isSoul: p.index === 2 })) } }).pole, 'a');
});

test('同一主題（工作）：四套都有指標與白話，不含未定義', () => {
  const wt = workTopic(r);
  assert.equal(wt.rows.length, 4);
  for (const row of wt.rows) assert.ok(row.indicator && row.text && !/undefined|NaN/.test(row.indicator + row.text), row.system);
});

test('每個面向每套系統都有依據文字', () => {
  for (const d of compareDimensions(r)) {
    assert.equal(d.rows.length, 4);
    for (const row of d.rows) assert.ok(row.basis && !row.basis.includes('undefined'), `${d.id}/${row.system}`);
  }
});

test('合併提問：四套資料、逐年對照、有寫的事排第一，隱私選項有效', () => {
  const say = '新公司挖角，薪水多兩成但要出差。該不該去？';
  const md = buildAiBrief(compareBriefData(r, { today: '2026-12-26' }), { say, today: '2026-12-26', age: 36 });
  for (const s of ['人類圖：', '星座：', '八字：', '紫微：', '網站整理的對照', '四套系統對起來看', '小明', '1990-06-15 14:30', say]) assert.ok(md.includes(s), s);
  assert.ok(md.indexOf(say) < md.indexOf('網站整理的對照'), '訪客寫的事要排在資料前面');
  assert.ok(!/undefined|NaN|\[object/.test(md));
  const years = compareBriefData(r, { today: '2026-12-26' }).outlook;
  assert.deepEqual(years.years.map((y) => y.year), [2026, 2027, 2028, 2029]);
  for (const y of years.years) assert.equal(y.lines.length, 4, `${y.year} 四套都要有一行`);
  // 人類圖那一行：接通的中心要追得到是哪條通道，排在前三名以外的通道也要列編號
  const full = hdOutlook(r.hd, '2026-12-26').years; for (const [i, y] of years.years.entries()) { const line = y.lines.find((t) => t.startsWith('人類圖')); for (const c of full[i].channels) assert.ok(line.includes(c.id), `${y.year} ${c.id}`); }
  const hidden = buildAiBrief(compareBriefData(r, { hidePersonal: true, today: '2026-12-26' }), { today: '2026-12-26', hide: true });
  assert.ok(!hidden.includes('小明') && !hidden.includes('1990-06-15'));
});

test('合併提問：一月初，紫微和八字的去年還沒走完，要寫出來', () => {
  const o = compareBriefData(r, { today: '2027-01-10' }).outlook;
  assert.deepEqual(o.years.map((y) => y.year), [2027, 2028, 2029, 2030]);
  assert.ok(o.turns.some((t) => t.startsWith('紫微的 2026 年還沒走完，走到 2027-02-05 為止')) && o.turns.some((t) => t.startsWith('八字的 2026 年還沒走完')), o.turns.join('｜'));
  assert.ok(!compareBriefData(r, { today: '2027-03-01' }).outlook.turns.some((t) => t.includes('還沒走完')));
});
