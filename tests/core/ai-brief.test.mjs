// ai-brief.test.mjs — 「給 AI 的完整提問」純函式測試（核心模組＋紫微、八字資料）。虛構出生資料。
import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { buildAiBrief, TOPICS, timeAsk, askerOf, briefFilename, todayStr } from '../../assets/js/core/core-ai-brief.js';
import { _injectIztro, computeZiwei } from '../../assets/js/ziwei/ziwei-engine.js';
import { ziweiBriefData } from '../../assets/js/ziwei/ziwei-brief.js';
import { computePillarsFromBirth } from '../../assets/js/bazi/bazi-pillars.js';
import { analyzeChart } from '../../assets/js/bazi/bazi-shishen.js';
import { baziBriefData } from '../../assets/js/bazi/bazi-brief.js';

globalThis.self = globalThis.self || globalThis;
_injectIztro(createRequire(import.meta.url)('../../assets/vendor/iztro/iztro.min.js'));

const today = '2026-12-26';
const chart = computeZiwei({ year: 1990, month: 6, day: 15, hour: 14, minute: 30, gender: 'female', refDate: today });
const data = (o = {}) => ziweiBriefData(chart, { name: '小明', today, ...o });
const SAY = '工作八年，有人挖角但要常出差。\n該不該去？明年適合買房嗎？';
// 指示的部分（不含命盤資料）
const askPart = (t) => t.slice(t.indexOf('## 請這樣解讀'));

test('訪客寫的近況和問題原文照放，排在命盤前面，並要求先回答', () => {
  const t = buildAiBrief(data(), { say: SAY, today, age: 36 });
  const at = (s) => { const i = t.indexOf(s); assert.ok(i >= 0, `缺少：${s}`); return i; };
  assert.ok(at(SAY) < at('## 關於我') && at('## 關於我') < at('## 十二宮') && at('## 十二宮') < at('## 今年和未來三年') && at('## 今年和未來三年') < at('## 請這樣解讀'));
  for (const s of ['# 請幫我解讀小明的紫微斗數命盤', '今天是 2026-12-26', '請叫我小明', '我 36 歲', '1990-06-15']) at(s);
  assert.match(askPart(t), /從我寫的事開始。問了幾件就答幾件/);
  assert.ok(askPart(t).includes('跟我寫的事有關的多講'));
  assert.ok(!/undefined|NaN|\[object/.test(t));
});

test('沒寫問題：請 AI 自己挑重點先講，不先反問訪客；選了主題就直接談主題', () => {
  const t = buildAiBrief(data(), { today, age: 36 });
  assert.match(askPart(t), /先講我現在最該知道的事，由你從資料裡挑/); assert.ok(!/先問我|請先告訴我/.test(t));
  const one = askPart(buildAiBrief(data(), { topics: ['money'], today, age: 36 }));
  assert.ok(one.includes('請談我選的主題') && !one.includes('最該知道') && !one.includes(TOPICS.self.ask));
  const both = askPart(buildAiBrief(data(), { say: SAY, topics: ['money'], today, age: 36 })); assert.ok(both.indexOf('從我寫的事開始') < both.indexOf('接著談我選的主題'));
});

test('主題可以複選；一個都沒選就全部都列；只問個性時不附逐年要求', () => {
  const nums = (t) => (askPart(t).match(/^- \*\*/gm) || []).length; const some = buildAiBrief(data(), { topics: ['love', 'money'], today, age: 36 });
  assert.ok(some.includes(TOPICS.love.ask) && some.includes(TOPICS.money.ask) && !some.includes(TOPICS.health.ask)); assert.equal(nums(some), 3); // 兩個主題＋接下來幾年
  assert.ok(some.includes('逐年講感情、錢會怎麼走'));
  const all = buildAiBrief(data(), { today, age: 36 }); for (const k of ['self', 'love', 'career', 'money', 'health', 'people']) assert.ok(all.includes(TOPICS[k].ask), k); assert.equal(nums(all), 7);
  assert.equal(nums(buildAiBrief(data(), { topics: ['self'], today, age: 36 })), 1);
  assert.ok(buildAiBrief(data(), { topics: ['years'], today, age: 36 }).includes('**接下來幾年**'));
});

test('指示只說要什麼：沒有一串「不要、不得、禁止」，也不叫 AI 避談錢和健康；沒有固定開場和每段附依據', () => {
  for (const opts of [{}, { say: SAY }, { topics: ['money'] }]) {
    const a = askPart(buildAiBrief(data(), { today, age: 36, ...opts })); for (const w of ['不要', '不得', '不可', '禁止', '醫療判斷', '投資建議', '免責', '開頭先用一小段', '「依據：」']) assert.ok(!a.includes(w), w);
  }
  for (const w of [/投資風格/, /各放幾成/, /該停/, /先說你的假設/, /沒有保證/]) { assert.match(TOPICS.money.ask, w); } assert.match(TOPICS.health.ask, /一般醫學建議/); assert.match(TOPICS.health.ask, /兩週內/);
});

test('三種說話對象：孩子的盤跟家長談、學生的盤跟學生談、長輩談退休', () => {
  const kid = buildAiBrief(data(), { today, age: 8 }); assert.ok(kid.includes('我是家長，這是我孩子的盤，孩子叫小明，今年 8 歲；請對著我說話') && kid.includes(TOPICS.people.child) && kid.includes('先講這孩子現在最該知道的事') && !kid.includes('請叫我小明'));
  assert.ok(buildAiBrief(ziweiBriefData(chart, { today }), { today, age: 8 }).startsWith('# 請幫我解讀我孩子的紫微斗數命盤'));
  const teen = buildAiBrief(data(), { today, age: 15 }); assert.ok(teen.includes('請叫我小明') && teen.includes('我 15 歲，還在念書') && teen.includes(TOPICS.people.teen)); assert.ok(!/耍賴|孩子才聽得進去|從小建立/.test(teen));
  for (const t of [kid, teen]) assert.ok(!askPart(t).includes('投資') && !askPart(t).includes('換跑道') && !askPart(t).includes('**感情**'));
  assert.ok(buildAiBrief(data(), { today, age: 0 }).includes('還沒滿 1 歲'));
  const old = buildAiBrief(data(), { today, age: 66 }); assert.ok(old.includes(TOPICS.career.senior) && !old.includes(TOPICS.career.ask) && old.includes(TOPICS.money.senior));
  assert.deepEqual([null, 0, 12, 13, 17, 18, 59, 60].map(askerOf), ['adult', 'child', 'child', 'teen', 'teen', 'adult', 'adult', 'senior']);
  for (const k of ['self', 'love', 'career', 'money', 'health', 'people']) for (const who of ['teen', 'child']) assert.ok(TOPICS[k][who], `${k} 少了 ${who} 的問法`);
});

test('不附上生日與稱呼：姓名、生日、年齡、虛歲都拿掉；學生和家長的說話對象仍保留', () => {
  const t = buildAiBrief(data({ hidePersonal: true }), { today, age: 36, hide: true });
  for (const w of ['小明', '1990', '36 歲', '虛歲 ']) assert.ok(!t.includes(w), w); assert.ok(t.includes('生日已隱去'));
  const kid = buildAiBrief(data({ hidePersonal: true }), { today, age: 8, hide: true }); assert.ok(kid.includes('我是家長，這是我孩子的盤，還沒上國中') && !kid.includes('8 歲') && !kid.includes('小明') && !askPart(kid).includes('投資'));
  const teen = buildAiBrief(data({ hidePersonal: true }), { today, age: 15, hide: true }); assert.ok(teen.includes('我還在念書，未滿 18 歲') && !teen.includes('15 歲'));
});

test('時間怎麼講：剩幾天照國曆算；年底收尾、年初說清楚哪一年是今年、年中先講剩下的月份', () => {
  const o = (day, now, end, months) => ({ today: day, thisYear: +day.slice(0, 4), now, end, months, daysLeft: 999 });
  assert.match(timeAsk(o('2026-12-26', 2026, '2027-02-05'), '感情'), /2026 年含今天只剩 6 天（命盤的這一年走到 2027-02-05），用兩三句收尾就好，篇幅留給 2027、2028、2029 這三年/);
  assert.match(timeAsk(o('2026-12-31', 2026, '2026-12-31', true), '感情'), /只剩 1 天，/);
  assert.match(timeAsk(o('2027-01-05', 2026, '2027-02-05'), '感情'), /我說的「今年」就是 2027 年。命盤的 2026 年走到 2027-02-05 為止.*2027～2030 年/);
  assert.match(timeAsk(o('2026-06-05', 2026, '2027-02-05'), '感情'), /2026 年還有大約 7 個月/);
  assert.match(timeAsk(o('2026-09-23', 2026, '2027-02-05'), ''), /只剩 100 天/); assert.match(timeAsk(o('2026-09-22', 2026, '2027-02-05'), ''), /還有大約 3 個月/);
  assert.ok(timeAsk(o('2026-12-26', 2026, '2027-02-05'), '').includes('資料只排到年')); assert.ok(!timeAsk(o('2026-12-26', 2026, '2026-12-31', true), '').includes('資料只排到年'));
  // 紫微、八字的提問裡，不得再出現「2026 年只剩 42 天」這種把命盤換年日當成年底的說法
  assert.ok(buildAiBrief(data(), { today, age: 36 }).includes('2026 年含今天只剩 6 天'));
});

test('不含禁詞與工程術語（訪客會看到全文）', () => {
  for (const age of [8, 15, 36, 66]) { const t = buildAiBrief(data(), { today, age }); for (const w of ['神準', '命中註定', '大凶', '注定', '一定會', 'prompt', 'JSON', 'Markdown']) assert.ok(!t.includes(w), w); }
});

test('紫微：十二宮各一列，含對宮三合、宮干飛化；流年每年十行', () => {
  const t = buildAiBrief(data(), { today, age: 36 });
  assert.equal((t.match(/^\| (命宮|兄弟|夫妻|子女|財帛|疾厄|遷移|僕役|官祿|田宅|福德|父母)/gm) || []).length, 12);
  assert.ok(t.includes('宮干飛化') && t.includes('對宮；三合'));
  const d = data(); assert.deepEqual(d.outlook.years.map((y) => y.year), [2026, 2027, 2028, 2029]); for (const y of d.outlook.years) { assert.equal(y.lines.length, 9); assert.ok(y.short && !/undefined|本命；|；；/.test(y.lines.join() + y.short)); }
});

test('八字：四柱、五行、大運、流年都在，不再叫 AI 避開喜忌判斷', () => {
  const inp = { y: 1990, mo: 6, d: 15, h: 14, mi: 30, timeUnknown: false, city: { zh: '台北市' }, gender: 'female', trueSolarTime: false, name: '小明' };
  const c = computePillarsFromBirth({ year: 1990, month: 6, day: 15, hour: 14, minute: 30, tz: 'Asia/Taipei', gender: 'female', lon: 121.57 }); const an = analyzeChart(c.pillars);
  const t = buildAiBrief(baziBriefData(c, an, inp, { today }), { today, age: 36 });
  for (const s of ['# 請幫我解讀小明的八字命盤', '| 年柱 |', '| 時柱 |', '## 五行與強弱', '## 大運', '### 2027 丁未年', '什麼對我有利']) assert.ok(t.includes(s), s);
  assert.ok(!t.includes('用神') && !/undefined|NaN|\[object/.test(t));
  const h = buildAiBrief(baziBriefData(c, an, inp, { hidePersonal: true, today }), { today, hide: true, age: 36 }); assert.ok(!h.includes('小明') && !h.includes('1990'));
  const u = baziBriefData(computePillarsFromBirth({ year: 1990, month: 6, day: 15, hour: 12, minute: 0, tz: 'Asia/Taipei', gender: 'female', timeUnknown: true }), an, { ...inp, timeUnknown: true }, { today }); assert.match(u.caveats.join(), /時辰不確定/);
});

test('舊版資料也能組成提問（訪客快取裡可能還是舊檔）', () => {
  const t = buildAiBrief({ system: '紫微斗數', title: '我的紫微斗數命盤', source: 's', sections: [{ heading: '基本資料', lines: ['x'] }], caveats: ['y'] }, { situation: '剛換工作', question: '何時適合定下來？', today, age: 36 });
  assert.ok(t.includes('剛換工作\n何時適合定下來？') && t.includes('紫微斗數老師') && !t.includes('接下來幾年') && !/undefined|NaN/.test(t));
  assert.ok(buildAiBrief({ system: 'x', title: 't', sections: [], person: ['請叫我小明'] }, { today, age: 36 }).includes('請叫我小明'));
  // 反過來，新資料也保留舊版核心會讀的欄位
  const d = data(); for (const k of ['system', 'title', 'source', 'sections', 'caveats', 'person']) assert.ok(d[k] != null, k);
});

test('表格儲存格中的直線符號被替換', () => {
  const t = buildAiBrief({ system: 'x', title: 't', sections: [{ heading: 'h', table: { head: ['a|b'], rows: [['c|d']] } }] });
  assert.ok(t.includes('a／b') && t.includes('c／d'));
});

test('檔名與日期', () => {
  assert.equal(briefFilename('紫微斗數', '2026-11-21'), '紫微斗數-完整提問-2026-11-21.md');
  assert.equal(todayStr(new Date(2026, 0, 5)), '2026-01-05');
});
