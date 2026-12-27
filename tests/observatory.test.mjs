// observatory.test.mjs — 觀星台（自我探索首頁、八字、紫微的首屏儀器）。虛構出生資料，不用任何真人的。
import './_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { _injectIztro, computeZiwei, soulPalace } from '../assets/js/ziwei/ziwei-engine.js';
import { computeChartFromBirth } from '../assets/js/astrology/astro-chart.js';
import { siderealTime, horizon, ecl } from '../assets/js/observatory/hub.js';
import { chartsOf, readings, whose, today } from '../assets/js/observatory/hub-page.js';
import { chartOf as baziChart } from '../assets/js/bazi/bazi-ui.js';
import { stateOf as baziState, answer as baziSays, caption as baziCaption, figure as baziFigure } from '../assets/js/observatory/bazi-page.js';
import { stateOf as ziweiState, answer as ziweiSays, figure as ziweiFigure } from '../assets/js/observatory/ziwei-page.js';
import { start } from '../assets/js/observatory/read.js';
import { computePillarsFromBirth } from '../assets/js/bazi/bazi-pillars.js';
import { chartOf as ziweiChart } from '../assets/js/ziwei/ziwei-ui.js';
import { analyzeChart } from '../assets/js/bazi/bazi-shishen.js';
import { computeChart as hdChart } from '../assets/js/human-design/hd-engine.js';
import { TYPES } from '../assets/js/human-design/hd-data-texts.js';

globalThis.self = globalThis.self || globalThis;
_injectIztro(createRequire(import.meta.url)('../assets/vendor/iztro/iztro.min.js'));
const read = (f) => readFileSync(fileURLToPath(new URL(`../${f}`, import.meta.url)), 'utf8');

const TPE = { zh: '台北市', tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 };
const BIRTHS = [
  { y: 1990, mo: 1, d: 1, h: 0, mi: 0, city: TPE },
  { y: 1988, mo: 7, d: 15, h: 14, mi: 0, city: { zh: '東京', tz: 'Asia/Tokyo', lat: 35.68, lon: 139.69 } },
  { y: 2001, mo: 11, d: 3, h: 9, mi: 20, city: { zh: '倫敦', tz: 'Europe/London', lat: 51.51, lon: -0.13 } },
  { y: 1975, mo: 4, d: 22, h: 21, mi: 45, city: { zh: '紐約', tz: 'America/New_York', lat: 40.71, lon: -74.01 } },
  { y: 1966, mo: 9, d: 9, h: 5, mi: 10, city: { zh: '雪梨', tz: 'Australia/Sydney', lat: -33.87, lon: 151.21 } },
  { y: 2010, mo: 2, d: 3, h: 23, mi: 30, city: TPE },
].map((b) => ({ ...b, unknown: false }));

test('天球儀：上升點剛好在東方地平線，天頂點在正南正北那條線上', () => {
  for (const b of BIRTHS) {
    const c = computeChartFromBirth({ year: b.y, month: b.mo, day: b.d, hour: b.h, minute: b.mi, tz: b.city.tz, lat: b.city.lat, lon: b.city.lon });
    const lst = siderealTime(c.meta.utcMs, b.city.lon);
    const [e, , u] = horizon(ecl(c.points.asc.lon), lst, b.city.lat);
    assert.ok(Math.abs(u) < 0.006 && e > 0, `${b.city.zh} 上升點：高度 ${u}、東 ${e}`);
    const [me, , mu] = horizon(ecl(c.points.mc.lon), lst, b.city.lat);
    assert.ok(Math.abs(me) < 0.006 && mu > 0, `${b.city.zh} 天頂點：東 ${me}、高度 ${mu}`);
  }
});

test('天球儀：半夜的太陽在地平線下，正午的太陽在天上', () => {
  for (const [h, up] of [[0, false], [12, true]]) {
    const c = computeChartFromBirth({ year: 1990, month: 1, day: 1, hour: h, minute: 0, tz: TPE.tz, lat: TPE.lat, lon: TPE.lon });
    assert.equal(horizon(ecl(c.points.sun.lon), siderealTime(c.meta.utcMs, TPE.lon), TPE.lat)[2] > 0, up);
  }
});

test('四種讀法和各工具按下按鈕後的結果一致', () => {
  for (const b of BIRTHS) {
    const r = readings(chartsOf(b)); const inp = { ...b, timeUnknown: false, dayBoundary: 'zi23', trueSolarTime: false, useTrueSolar: false };
    const hd = hdChart({ year: b.y, month: b.mo, day: b.d, hour: b.h, minute: b.mi, tz: b.city.tz });
    assert.equal(r.hd.big, TYPES[hd.type].nameZh);
    for (const gender of ['male', 'female']) {
      const a = analyzeChart(baziChart({ ...inp, gender }).pillars);
      assert.equal(r.bazi.big, `日主${a.dayGanName}${a.dayWuxing}`);
      const soul = soulPalace(ziweiChart({ ...inp, gender }).chart);
      if (soul.major.length) assert.equal(r.ziwei.big, `命宮${soul.major.map((m) => m.name).join('、')}`); else assert.match(r.ziwei.small, /借對宮/);
    }
    assert.ok(!/undefined|null|NaN/.test(JSON.stringify(r)), JSON.stringify(r));
  }
});

test('紫微的主星和四化不受性別影響，所以首頁不用問性別', () => {
  for (const b of BIRTHS) {
    const stars = (gender) => computeZiwei({ year: b.y, month: b.mo, day: b.d, hour: b.h, minute: b.mi, gender }).palaces.map((p) => [p.name, p.branch, p.major.map((m) => [m.name, m.mutagen])]);
    assert.deepEqual(stars('male'), stars('female'));
  }
});

test('不知道時辰：人類圖和紫微不給答案，星座和八字講明哪一項不確定', () => {
  const at = (y, mo, d) => readings(chartsOf({ y, mo, d, h: 0, mi: 0, unknown: true, city: TPE }));
  const r = at(1990, 1, 1);
  assert.equal(r.hd.big, '還要出生時間'); assert.equal(r.ziwei.big, '還要出生時間');
  assert.match(r.astro.big, /^太陽/); assert.doesNotMatch(r.astro.small, /^上升/); assert.match(r.bazi.big, /^日主/);
  assert.match(at(1990, 3, 21).astro.small, /剛好換星座/); // 1990 年春分：台北 3 月 21 日清晨 5 點多
  assert.match(at(1990, 2, 4).bazi.small, /剛好換節氣/); // 1990 年立春：台北 2 月 4 日上午
});

const bz = (y, mo, d, h, gender = 'male', mi = 0) => ({ y, mo, d, h, mi, timeUnknown: false, city: TPE, gender, dayBoundary: 'zi23', trueSolarTime: false, name: '' });

test('八字大運：照實際的起運年月判斷走到哪一格，還沒起運和走完十格都不硬標', () => {
  const now = new Date(2026, 11, 26);
  const kid = baziState(bz(2019, 12, 1, 0), now); // 約 7 歲 8 個月起運，這天才 7 歲多
  assert.equal(kid.now, -1); assert.match(baziSays('luck', kid), /現在還沒到/);
  const old = baziState(bz(1931, 1, 1, 0), now); assert.equal(old.now, 9); assert.match(baziFigure(old), /fill="#232020"\/><circle/); // 第十格也要畫得出來
  for (const [y, h] of [[1990, 0], [1984, 9], [2001, 20]]) { const s = baziState(bz(y, 6, 15, h), now); const st = s.chart.luck.startAge.decimal; const lived = (now - new Date(y, 5, 15)) / (365.2425 * 864e5); assert.ok(lived >= st + 10 * s.now && lived < st + 10 * (s.now + 1)); }
  for (let i = 0; i < 400; i++) { const d = new Date(Date.UTC(1960, 0, 1 + i * 37, i % 24)); const { startAge } = computePillarsFromBirth({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: 0, tz: TPE.tz, gender: i % 2 ? 'male' : 'female' }).luck; assert.ok(startAge.months < 12 && Math.abs(startAge.years + startAge.months / 12 - startAge.decimal) < 0.05); }
});

test('八字：沒選性別就用男性的排法示範，不寫現在走到哪一格，圖上也不標', () => {
  const s = baziState({ ...bz(1990, 1, 1, 0), gender: '' }, new Date(2026, 11, 26));
  assert.equal(s.now, -1); assert.match(baziSays('luck', s), /^選好性別/); assert.match(baziFigure(s), /男性的排法示範/); assert.doesNotMatch(baziFigure(s), /fill="#232020"\/><circle/);
  assert.notEqual(baziSays('luck', baziState({ ...bz(1990, 1, 1, 0), gender: 'male' })), baziSays('luck', baziState({ ...bz(1990, 1, 1, 0), gender: 'female' })));
});

test('讀圖段的窗：要看的範圍一定在窗裡，不會移到圖外面；一格一格的表會貼齊圖邊', () => {
  for (const snap of [true, false]) for (const [a, b, all, span] of [[0, 40, 600, 200], [280, 320, 600, 200], [560, 600, 600, 200], [150, 340, 600, 200], [-20, 60, 600, 200], [0, 600, 600, 700]]) {
    const x = start(a, b, all, span, snap); const why = `${a}～${b} snap=${snap} → ${x}`;
    if (span >= all) { assert.equal(x, (all - span) / 2, why); continue; } // 整張圖放得下就置中
    assert.ok(x <= a && x + span >= b, why); assert.ok(x >= Math.min(0, a) && x + span <= Math.max(all, b), why);
  }
  assert.equal(start(0, 190, 600, 200, true), 0); assert.equal(start(410, 560, 600, 200, true), 400);
});

test('八字：比例和強弱分界對得上，並列的都列出來', () => {
  const near = baziState(bz(1990, 1, 3, 22)); assert.match(baziSays('strength', near), /^中和，.*54\.\d%/); // 四捨五入成 55% 會和「55% 以上偏強」打架
  assert.match(baziCaption(baziState(bz(1990, 1, 1, 20))), /五行火、土並列最多，各占/);
  const many = baziSays('shishen', baziState(bz(1990, 1, 2, 2))); assert.equal(many.split('、').length, 4, many);
});

test('紫微：還沒到第一個大限時講清楚，不把童限那一宮當成現在的大限', () => {
  const inp = (y, mo, d, gender) => ({ y, mo, d, h: 0, mi: 0, city: TPE, gender, useTrueSolar: false, name: '' });
  const y = new Date().getFullYear(); const baby = ziweiState(inp(y - 1, 6, 12, 'female')); const dec = baby.chart.horoscope.decadal;
  if (dec.childhood) { assert.equal(dec.range, null); assert.match(ziweiSays('luck', baby), /才進入第一個大限，現在還沒到/); assert.doesNotMatch(ziweiFigure(baby), /class="fr" data-k="luck"/); }
  const adult = ziweiState(inp(1990, 1, 1, 'female')).chart.horoscope; assert.equal(adult.decadal.childhood, false); assert.ok(adult.nominalAge >= adult.decadal.range[0] && adult.nominalAge <= adult.decadal.range[1]);
  assert.doesNotMatch(ziweiFigure(ziweiState(inp(1990, 1, 1, null))), /data-k="[^"]*luck/, '沒選性別就不標大限');
});

test('首頁：命宮空宮就寫空宮，不把對宮的星說成自己的', () => {
  const r = readings(chartsOf({ y: 1990, mo: 1, d: 14, h: 0, mi: 0, unknown: false, city: TPE })).ziwei;
  assert.equal(r.big, '命宮空宮'); assert.match(r.small, /借對宮的.+來看/);
});

test('示範日期要講明是示範，改過表單才說是訪客的', () => {
  const c = chartsOf(BIRTHS[0]);
  assert.match(whose(c, false), /示範日期 1990 年 1 月 1 日 00:00/);
  assert.doesNotMatch(whose(c, true), /示範/);
  assert.match(today(new Date(2026, 11, 26)).line, /^今天是..日。/);
});

test('頁面載入的版本號和模組裡互相引用的一致，換檔時不會一半新一半舊', () => {
  const scripts = read('_includes/scripts.html'); const v = (re, s) => [...s.matchAll(re)].map((m) => m[1]);
  for (const name of ['bazi', 'ziwei']) {
    const [a] = v(new RegExp(`observatory/${name}-page\\.js' \\| relative_url \\}\\}\\?v=([\\w-]+)`, 'g'), scripts);
    const [b] = v(new RegExp(`${name}-ui\\.js\\?v=([\\w-]+)`, 'g'), read(`assets/js/observatory/${name}-page.js`));
    assert.ok(a && a === b, `${name}：scripts.html 是 ${a}，頁面模組裡是 ${b}`);
  }
  const sky = [read('human-design/index.html'), read('assets/js/observatory/hub-page.js')].map((x) => v(/hd-sky\.js(?:' \| relative_url \}\})?\?v=([\w-]+)/g, x)[0]);
  assert.ok(sky[0] && sky[0] === sky[1], `星盤：人類圖頁是 ${sky[0]}，首頁是 ${sky[1]}`);
  const css = ['explore/index.html', 'bazi/index.html', 'ziwei/index.html', 'human-design/index.html'].map((f) => v(/observatory\.css\?v=([\w-]+)/g, read(f))[0]);
  assert.equal(new Set(css).size, 1, css.join('、'));
});
