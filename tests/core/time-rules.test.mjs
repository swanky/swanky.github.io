// time-rules.test.mjs — 歷史時區、夏令時間（DST）、台灣日治 JST、真太陽時與多規則差異比對測試。
import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  inspectBirthTime, shiftWallClock, minutesToShichenBoundary,
  compareRuleVariants, normalizeTimeRules,
} from '../../assets/js/core/core-time-rules.js';

const TPE = { zh: '台北市', tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 };
const NYC = { zh: '紐約', tz: 'America/New_York', lat: 40.71, lon: -74.01 };

test('台灣歷史時區：1942 日治 UTC+9 與 1975 夏令時間偵測與回撥 -60 分', () => {
  const jst = inspectBirthTime({ y: 1942, mo: 6, d: 15, h: 10, mi: 0, city: TPE });
  assert.equal(jst.offsetMin, 540);
  assert.equal(jst.isTaiwanJst, true);
  assert.ok(jst.notices.some((n) => n.includes('1937 年 10 月至 1945 年 9 月')));

  const dstWall = inspectBirthTime({ y: 1975, mo: 7, d: 15, h: 13, mi: 20, city: TPE }, { dstPolicy: 'wall' });
  assert.equal(dstWall.isDst, true);
  assert.equal(dstWall.dstDeltaMin, 60);
  assert.equal(dstWall.easternClockStr, '1975-07-15 13:20');

  const dstStd = inspectBirthTime({ y: 1975, mo: 7, d: 15, h: 13, mi: 20, city: TPE }, { dstPolicy: 'standard' });
  assert.equal(dstStd.wallBaseStr, '1975-07-15 12:20');
  assert.equal(dstStd.easternClockStr, '1975-07-15 12:20');
});

test('海外歷史夏令時與春季空缺時段偵測（紐約夏季 UTC-4、台北 1975-04-01 00:30 gap）', () => {
  const ny = inspectBirthTime({ y: 1990, mo: 7, d: 15, h: 14, mi: 30, city: NYC });
  assert.equal(ny.offsetMin, -240);
  assert.equal(ny.isDst, true);
  assert.equal(ny.dstDeltaMin, 60);

  const gap = inspectBirthTime({ y: 1975, mo: 4, d: 1, h: 0, mi: 30, city: TPE });
  assert.equal(gap.tzStatus, 'gap');
  assert.ok(gap.notices.some((n) => n.includes('空缺時段')));
});

test('真太陽時、時辰交界距離、晚子時與手動 UTC 偏移備援', () => {
  const stdRef = inspectBirthTime({ y: 2027, mo: 1, d: 2, h: 13, mi: 5, city: TPE }, { trueSolar: false });
  assert.equal(stdRef.boundaryDistMin, 5);
  assert.equal(stdRef.easternClockStr, '2027-01-02 13:05');
  assert.ok(stdRef.notices.some((n) => n.includes('距離時辰交界僅 5 分鐘')));

  const tstRef = inspectBirthTime({ y: 2027, mo: 1, d: 2, h: 13, mi: 5, city: TPE }, { trueSolar: true });
  assert.equal(tstRef.trueSolarStr, '2027-01-02 13:08');
  assert.equal(tstRef.easternClockStr, '2027-01-02 13:08');
  assert.equal(tstRef.boundaryDistMin, 8);

  const late = inspectBirthTime({ y: 1995, mo: 10, d: 3, h: 23, mi: 30, city: TPE }, { dayBoundary: 'late-zi' });
  assert.equal(late.isLateZi, true);
  assert.ok(late.notices.some((n) => n.includes('晚子時歸當日')));

  const manual = inspectBirthTime({ y: 1990, mo: 6, d: 15, h: 12, mi: 0, city: NYC }, { manualOffsetMin: 480 });
  assert.equal(manual.offsetMin, 480);
  assert.equal(manual.isDst, false);

  assert.equal(minutesToShichenBoundary(0, 55), 5);
  assert.equal(minutesToShichenBoundary(23, 0), 0);
  assert.deepEqual(shiftWallClock(2026, 12, 31, 23, 45, 30), { y: 2027, mo: 1, d: 1, h: 0, mi: 15 });
  assert.equal(normalizeTimeRules({ manualOffsetMin: 9999 }).manualOffsetMin, 840);
});

test('compareRuleVariants 能準確標出有變動與無變動的欄位', () => {
  const out = compareRuleVariants((r) => ({
    fields: [
      { key: 'const', system: 'A', label: '固定欄', value: '相同' },
      { key: 'var', system: 'B', label: '變動欄', value: r.dayBoundary === 'late-zi' ? '異' : '同' },
    ],
  }));
  assert.equal(out.variants.length, 4);
  assert.equal(out.anyChanged, true);
  assert.equal(out.changedCount, 1);
  assert.equal(out.rows[0].changed, false);
  assert.equal(out.rows[1].changed, true);
});
