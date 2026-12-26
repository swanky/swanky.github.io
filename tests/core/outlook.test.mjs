// outlook.test.mjs — 「今年和未來三年」：跨年邊界、換大限、換大運、行星日期。虛構出生資料。
import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { wrapPM180, norm360 } from '../../assets/js/core/core-astro.js';
import { hits, stays, cycles, track, lonOf, inYear, monthOf, whenZh, yearStart, DAY } from '../../assets/js/core/core-transits.js';
import { _injectIztro, computeZiwei } from '../../assets/js/ziwei/ziwei-engine.js';
import { ziweiOutlook, lunarNewYear } from '../../assets/js/ziwei/ziwei-outlook.js';
import { ziweiBriefData } from '../../assets/js/ziwei/ziwei-brief.js';
import { computePillarsFromBirth } from '../../assets/js/bazi/bazi-pillars.js';
import { analyzeChart } from '../../assets/js/bazi/bazi-shishen.js';
import { baziOutlook, lichunDay, zhiRelation, ganRelation, zhiGroups } from '../../assets/js/bazi/bazi-outlook.js';
import { baziBriefData } from '../../assets/js/bazi/bazi-brief.js';
import { computeChartFromBirth, signOf } from '../../assets/js/astrology/astro-chart.js';
import { astroOutlook } from '../../assets/js/astrology/astro-outlook.js';
import { astroBriefData } from '../../assets/js/astrology/astro-brief.js';
import { computeChart } from '../../assets/js/human-design/hd-engine.js';
import { hdOutlook } from '../../assets/js/human-design/hd-outlook.js';
import { lonToGateLine } from '../../assets/js/human-design/hd-mandala.js';
import { CHANNELS } from '../../assets/js/human-design/hd-data-channels.js';
import { buildAiBrief } from '../../assets/js/core/core-ai-brief.js';

globalThis.self = globalThis.self || globalThis;
const iztro = createRequire(import.meta.url)('../../assets/vendor/iztro/iztro.min.js'); _injectIztro(iztro);
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const zw = (o = {}) => computeZiwei({ year: 1990, month: 6, day: 15, hour: 14, minute: 30, gender: 'female', refDate: '2026-12-26', ...o });
const bz = (y, mo, d, gender = 'female') => computePillarsFromBirth({ year: y, month: mo, day: d, hour: 14, minute: 30, tz: 'Asia/Taipei', gender });
const contiguous = (years) => years.forEach((y, i) => { if (i) assert.equal(Date.parse(y.from) - Date.parse(years[i - 1].to), DAY); });

test('紫微：每一天都給今年和未來三個完整年度；過了國曆年、還沒到正月初一時多一列去年', () => {
  assert.deepEqual([2026, 2027, 2028, 2029].map((y) => iso(lunarNewYear(y))), ['2026-02-17', '2027-02-06', '2028-01-26', '2029-02-13']);
  const chart = zw(); const want = { '2026-02-16': [2025, 1], '2026-02-17': [2026, 354], '2026-07-01': [2026, 220], '2026-12-26': [2026, 42], '2026-12-31': [2026, 37], '2027-01-01': [2026, 36], '2027-02-05': [2026, 1], '2027-02-06': [2027, 354] };
  for (const [day, [now, left]] of Object.entries(want)) {
    const o = ziweiOutlook(chart, day); const G = +day.slice(0, 4); assert.equal(o.thisYear, G, day); assert.equal(o.now, now, day); assert.equal(o.daysLeft, left, day);
    assert.deepEqual(o.years.map((y) => y.year), Array.from({ length: G + 3 - now + 1 }, (_, i) => now + i), day); contiguous(o.years);
    assert.ok(day >= o.years[0].from && day <= o.years[0].to, `${day} 要落在第一列那一年`);
  }
});

test('紫微：每年的干支、流年命宮、四化、虛歲、大限和 iztro 逐日排的一致', () => {
  for (const [y, mo, d, gender] of [[1990, 6, 15, 'female'], [1984, 11, 3, 'male'], [1972, 1, 20, 'female'], [2003, 8, 9, 'male'], [2018, 3, 8, 'female']]) {
    const chart = zw({ year: y, month: mo, day: d, gender }); const o = ziweiOutlook(chart, '2026-12-26'); const a = iztro.astro.bySolar(`${y}-${mo}-${d}`, chart.input.timeIndex, gender === 'male' ? '男' : '女', true, 'zh-TW');
    for (const r of o.years) for (const day of [r.from, r.to]) {
      const h = a.horoscope(day, chart.input.timeIndex); assert.equal(h.yearly.heavenlyStem + h.yearly.earthlyBranch, r.ganzhi, day); assert.equal(h.yearly.index, r.index, day);
      assert.deepEqual([...h.yearly.mutagen], r.mutagen.map((m) => m.star)); assert.equal(h.age.nominalAge, r.age, day); assert.equal(h.decadal.index, r.decadal.index, day);
      for (const m of r.mutagen) assert.ok(m.index < 0 || [...chart.palaces[m.index].major, ...chart.palaces[m.index].minor].some((s) => s.name === m.star));
    }
  }
});

test('紫微：換大限、進入第一個大限、本命年都標在正確的那一年', () => {
  let changed = 0; let first = 0;
  for (const y of [1950, 1957, 1964, 1971, 1975, 1979, 1982, 1983, 1986, 1990, 1993, 1997, 2003, 2008, 2012, 2017, 2019, 2020, 2021, 2022, 2023, 2024, 2025]) {
    const chart = zw({ year: y }); const o = ziweiOutlook(chart, '2026-12-26');
    o.years.forEach((r, i) => {
      const said = r.flags.find((f) => /大限/.test(f)); const b = o.years[i - 1]; const kid = r.decadal.childhood; assert.equal(!!said, !!b && !kid && (b.decadal.childhood || b.decadal.index !== r.decadal.index), `${y} 年生 ${r.year}`);
      if (said && said.includes('換大限')) { changed += 1; assert.equal(r.age, r.decadal.range[0], '換大限那年的虛歲就是新大限的起始歲數'); }
      if (said && said.includes('第一個')) { first += 1; assert.equal(r.age, r.decadal.firstAge); }
      assert.equal(r.flags.includes('本命年（值太歲）'), (r.year - y) % 12 === 0);
    });
  }
  assert.ok(changed >= 4 && first >= 2, `換大限 ${changed}、進第一個大限 ${first}`);
});

test('八字：立春換年，前一天還是去年；四年干支正確', () => {
  assert.deepEqual([2026, 2027, 2028, 2029, 2030].map((y) => iso(lichunDay(y))), ['2026-02-04', '2027-02-04', '2028-02-04', '2029-02-03', '2030-02-04']);
  const c = bz(1990, 6, 15); const at = (today) => baziOutlook(c, { today, birthDay: '1990-06-15' });
  for (const [day, now, n] of [['2026-02-03', 2025, 5], ['2026-02-04', 2026, 4], ['2026-12-26', 2026, 4], ['2027-01-01', 2026, 5], ['2027-02-03', 2026, 5], ['2027-02-04', 2027, 4]]) { const o = at(day); assert.equal(o.now, now, day); assert.equal(o.years.length, n, day); assert.equal(o.years[o.years.length - 1].year, +day.slice(0, 4) + 3); contiguous(o.years); }
  assert.deepEqual(at('2026-12-26').years.map((y) => y.ganzhi), ['丙午', '丁未', '戊申', '己酉']);
});

test('八字：換大運標在正確的那一年，前後大運接得起來', () => {
  let n = 0;
  for (let y = 1950; y <= 2022; y += 3) for (const g of ['male', 'female']) {
    const c = bz(y, 6, 15, g); const o = baziOutlook(c, { today: '2026-12-26', birthDay: `${y}-06-15` });
    for (const r of o.years) { const flag = r.flags.some((f) => f.includes('大運')); assert.equal(flag, !!r.next); if (r.next) { n += 1; const when = `${r.next.month}-15`; assert.ok(when >= r.from.slice(0, 8) + '01' && when <= r.to.slice(0, 8) + '28', `${y} ${when} ${r.from}`); } }
    const s = o.steps; s.forEach((x, i) => { if (i) assert.equal(Math.round((x.from - s[i - 1].to) / DAY), 0); });
  }
  assert.ok(n > 5, `換大運 ${n} 次`);
});

test('八字：換大運那一年，換之前和換之後的大運都要和流年比；小孩和高齡的說法要對', () => {
  // 1984-06-15 14:30 女：2027 年 9 月從丙寅換到乙丑，丁未年和乙丑是未丑沖
  const c = bz(1984, 6, 15); const y27 = baziOutlook(c, { today: '2026-12-26', birthDay: '1984-06-15' }).years[1]; assert.equal(y27.next.ganName + y27.next.zhiName, '乙丑'); assert.equal(y27.next.month, '2027-09');
  assert.ok(y27.links.some((t) => t.includes('未和丑沖') && t.includes('換運後的大運')), y27.links.join('；'));
  const text = (y, mo, d, g) => { const p = bz(y, mo, d, g); const inp = { y, mo, d, h: 14, mi: 30, timeUnknown: false, city: { zh: '台北市' }, gender: g, name: '' }; const data = baziBriefData(p, analyzeChart(p.pillars), inp, { today: '2026-12-26' }); return JSON.stringify(data.outlook.years.map((y0) => y0.lines)) + data.outlook.turns.join(); };
  const kid = text(2024, 6, 15, 'male'); assert.ok(kid.includes('還沒起運') && kid.includes('這幾年都還沒起運；第一步大運約從') && !kid.includes('同一步大運'));
  const elder = text(1912, 6, 15, 'female'); assert.ok(elder.includes('已經走過上面列的十步大運') && !elder.includes('還沒起運'));
  assert.ok(baziOutlook(c, { today: '2026-12-26', birthDay: '1984-06-15' }).years.every((y) => /^\d\d:\d\d$/.test(y.at))); assert.ok(text(1990, 6, 15, 'female') && kid);
});

test('八字：干支的合沖刑害', () => {
  assert.equal(zhiRelation(0, 6), '沖'); assert.match(zhiRelation(0, 1), /六合/); assert.match(zhiRelation(6, 6), /刑/); assert.match(zhiRelation(0, 7), /害/); assert.equal(zhiRelation(0, 2), '');
  assert.match(ganRelation(0, 5), /合/); assert.match(ganRelation(0, 6), /沖/); assert.ok(zhiGroups(8, [0, 4]).some((s) => s.includes('三合水')));
});

test('星座：換座日期和公開星曆相符（台灣時間）', () => {
  const sign = (lon) => signOf(lon); const into = (id, y, s) => stays(id, y, 2026, 2029, sign).find((x, i) => i && x.p === s);
  // 木星進獅子 2026-06-30、土星進牡羊 2026-02-14、天王星進雙子 2026-04-26、海王星進牡羊 2026-01-27
  for (const [id, y, s, day] of [['jupiter', 2026, 4, '2026-06-30'], ['saturn', 2026, 0, '2026-02-14'], ['uranus', 2026, 2, '2026-04-26'], ['neptune', 2026, 0, '2026-01-27']]) { const got = into(id, y, s); assert.ok(got, id); assert.ok(Math.abs(got.t - Date.parse(`${day}T00:00:00+08:00`)) < 1.5 * DAY, `${id} ${iso(got.t)}`); }
  assert.equal(whenZh(into('jupiter', 2026, 4).t), '6 月底');
});

test('星座：對上角度的日期和逐日掃描差在兩天內，逆行的三次都抓得到', () => {
  let n = 0; let triple = 0;
  for (const id of ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto']) {
    const days = []; for (let t = yearStart(2026); t < yearStart(2030); t += DAY) days.push([t, lonOf(id, t)]);
    for (let target = 3; target < 360; target += 9) {
      const brute = []; for (let i = 1; i < days.length; i++) { const p = wrapPM180(days[i - 1][1] - target); const q = wrapPM180(days[i][1] - target); if (Math.abs(p) < 40 && Math.abs(q) < 40 && (p < 0) !== (q < 0)) brute.push(days[i][0]); }
      const got = hits(id, norm360(target), 2026, 2029).filter((t) => t < yearStart(2030)); assert.equal(got.length, brute.length, `${id} ${target}`); got.forEach((t, i) => assert.ok(Math.abs(t - brute[i]) <= 2 * DAY, `${id} ${target} ${iso(t)} ${iso(brute[i])}`)); n += got.length; if (got.length >= 3) triple += 1;
    }
  }
  assert.ok(n > 30 && triple > 2, `${n} 次、三次以上 ${triple} 組`);
});

test('慢行星轉向前後碰到同一個角度的兩次都抓得到（固定間隔取樣會漏掉）', () => {
  // 1989-05-18 18:37 台北，天王星在 2026 年 2 月初轉向，來回兩次合本命太陽
  const c = computeChartFromBirth({ year: 1989, month: 5, day: 18, hour: 18, minute: 37, tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 });
  assert.deepEqual(hits('uranus', c.points.sun.lon, 2026, 2029).filter((t) => inYear(t, 2026)).map(iso), ['2026-02-01', '2026-02-07']);
  let n = 0;
  for (const id of ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto']) {
    const L = track(id, 2026, 2029); const turn = L.filter((x, i) => i > 1 && i < L.length - 2 && wrapPM180(x.lon - L[i - 1].lon) * wrapPM180(L[i + 1].lon - x.lon) < 0); assert.ok(turn.length >= 6, `${id} 轉向 ${turn.length} 次`);
    for (const x of turn) { const dir = wrapPM180(lonOf(id, x.t - 3 * DAY) - x.lon) < 0 ? 1 : -1; const target = norm360(x.lon - dir * (id === 'jupiter' ? 0.02 : 0.004)); const near = hits(id, target, 2026, 2029).filter((t) => Math.abs(t - x.t) < 12 * DAY); assert.equal(near.length, 2, `${id} ${iso(x.t)} ${near.map(iso)}`); n += 1; }
  }
  assert.ok(n > 30);
});

test('剛出生那一兩年的來回不算回歸；出生前的相位不列；真的走完一圈才標', () => {
  const at = (y, mo, d) => computeChartFromBirth({ year: y, month: mo, day: d, hour: 14, minute: 30, tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 }); const flags = (c) => astroOutlook(c, '2026-12-26').years.flatMap((y) => y.cycles);
  assert.deepEqual(flags(at(2026, 10, 1)), []); assert.deepEqual(flags(at(2025, 3, 1)), []);
  assert.ok(flags(at(1997, 6, 15)).some((f) => f.includes('土星回歸'))); assert.ok(flags(at(2015, 7, 1)).some((f) => f.includes('木星回到本命位置'))); assert.ok(flags(at(2012, 10, 1)).some((f) => f.includes('對面')));
  const born = at(2026, 10, 1); const y0 = astroOutlook(born, '2026-12-26').years[0]; for (const h of y0.hits) for (const m of h.list) assert.ok(m > born.meta.utcMs, h.key);
  assert.deepEqual(cycles({ saturn: born.points.saturn.lon }, 2026, 2029, born.meta.utcMs), []);
});

test('星座：四個國曆年；沒有出生時間就不講宮位、月亮和推運', () => {
  const full = computeChartFromBirth({ year: 1990, month: 6, day: 15, hour: 14, minute: 30, tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 });
  for (const [day, G] of [['2026-12-31', 2026], ['2027-01-01', 2027]]) { const o = astroOutlook(full, day); assert.deepEqual(o.years.map((y) => y.year), [G, G + 1, G + 2, G + 3]); assert.equal(o.now, G); }
  assert.equal(astroOutlook(full, '2026-12-31').daysLeft, 1);
  const birth = { y: 1990, mo: 6, d: 15, h: 12, mi: 0, cityName: '台北市', timeUnknown: true };
  const bare = computeChartFromBirth({ year: 1990, month: 6, day: 15, hour: 12, minute: 0, tz: 'Asia/Taipei', timeUnknown: true }); assert.ok(!bare.houseCusps);
  const t = buildAiBrief(astroBriefData(bare, birth, { today: '2026-12-26' }), { today: '2026-12-26', age: 36 }); const years = t.slice(t.indexOf('## 今年和未來三年'), t.indexOf('## 請這樣解讀'));
  assert.ok(!/第 \d+ 宮|本命月亮|本命上升|推運/.test(years)); assert.ok(years.includes('木星') && !/undefined|NaN/.test(t));
});

test('人類圖：接通的通道都是「本命一個閘門＋行星走到另一個」，不重複本命已有的通道', () => {
  const chart = computeChart({ year: 1990, month: 6, day: 15, hour: 14, minute: 30, tz: 'Asia/Taipei' }); const o = hdOutlook(chart, '2026-12-26'); assert.deepEqual(o.years.map((y) => y.year), [2026, 2027, 2028, 2029]);
  const natal = new Set([...Object.values(chart.personality), ...Object.values(chart.design)].map((p) => p.gate)); const have = new Set(chart.definedChannels.map((c) => c.id)); const blank = [...chart.undefinedCenters, ...chart.fullyOpenCenters];
  let n = 0;
  for (const y of o.years) for (const c of y.channels) {
    n += 1; assert.ok(!have.has(c.id)); assert.ok(natal.has(c.own) && !natal.has(c.gate)); assert.deepEqual([...CHANNELS.find((x) => x.id === c.id).gates].sort(), [c.own, c.gate].sort()); assert.ok(c.opens.every((x) => blank.includes(x)) && c.when);
    // 逐日數一次天數：同一天有兩顆行星在那裡也只算一天
    let days = 0; for (let t = yearStart(y.year); t < yearStart(y.year + 1); t += DAY) if (['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'northNode', 'southNode'].some((id) => lonToGateLine(lonOf(id, t)).gate === c.gate)) days += 1;
    assert.ok(Math.abs(days - c.days) <= 4, `${y.year} ${c.id} ${days} ${c.days}`);
  }
  assert.ok(n > 8);
  const c27 = o.years[1].channels; assert.equal(c27[0].id, '42-53'); assert.ok(Math.abs(c27.find((c) => c.id === '4-63').days - 115) <= 2, '木星和南交點同時停在 4 號閘門的那 45 天只能算一次');
});

test('月份用台灣時間；年份邊界不漏不重', () => {
  assert.equal(monthOf(Date.parse('2026-12-31T17:00:00Z')), 1); assert.ok(inYear(Date.parse('2026-12-31T17:00:00Z'), 2027)); assert.ok(!inYear(Date.parse('2026-12-31T15:59:00Z'), 2027));
});

test('各種出生年都排得出乾淨的提問：剛出生、學生、壯年、長輩', () => {
  const today = '2026-12-26';
  for (const [y, mo, d] of [[2026, 10, 1], [2019, 5, 5], [2010, 2, 3], [2001, 12, 31], [1984, 2, 4], [1966, 9, 9], [1945, 1, 2], [1931, 7, 7]]) {
    const age = 2026 - y - (mo === 12 && d > 26 ? 1 : 0); const c = bz(y, mo, d); const day = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`; const inp = { y, mo, d, h: 14, mi: 30, timeUnknown: false, city: { zh: '台北市' }, gender: 'female', name: '' };
    const all = [ziweiBriefData(zw({ year: y, month: mo, day: d }), { today }), baziBriefData(c, analyzeChart(c.pillars), inp, { today }), astroBriefData(computeChartFromBirth({ year: y, month: mo, day: d, hour: 14, minute: 30, tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 }), { ...inp, cityName: '台北市' }, { today })];
    for (const data of all) { const t = buildAiBrief(data, { today, age }); assert.ok(!/undefined|NaN|\[object|Infinity|null/.test(t), `${day} ${data.system}`); assert.ok(data.outlook.years.length === 4); }
  }
});
