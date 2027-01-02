// ziwei-pro.test.mjs — 紫微斗數專業升級完整驗證：
// 1. 以參考命盤（2027-01-02 13:05，女，未時）逐宮、逐星、逐十二神、逐箭頭、逐八字大運核對。
// 2. 獨立演算法交叉驗證（子斗、正副截空旬空、流年虛歲、年支雜曜、流派隔離與規則碼往復）。
// 3. 多層運限疊盤、農曆排盤、三模式盤面、高解析 SVG、文字命盤書、本機命例簿與三深度 AI 提問。
import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  _injectIztro, computeZiwei, computeHoroscopeAt, computeZiweiBazi, compareSchools,
  trueSolarWallClock, shiftTimeSlot, lunarMonthsOfYear,
} from '../../assets/js/ziwei/ziwei-engine.js';
import {
  SCHOOL_PRESETS, STANDARD_MUTAGENS, encodeRuleCode, decodeRuleCode, normalizeRules,
  ziDouBranch, yearlyAgesForBranch, dualVoidStars, extraYearlyAdjStars,
} from '../../assets/js/ziwei/ziwei-rules.js';
import { renderZiweiBoard } from '../../assets/js/ziwei/ziwei-board.js';
import { buildZiweiProSvg } from '../../assets/js/ziwei/ziwei-svg.js';
import {
  buildZiweiTextReport, loadCases, saveCase, deleteCase, clearCases, exportCasesText, importCasesText,
} from '../../assets/js/ziwei/ziwei-export.js';
import { ziweiBriefData, ziweiQuickQuestions } from '../../assets/js/ziwei/ziwei-brief.js';
import { buildAiBrief } from '../../assets/js/core/core-ai-brief.js';
import { zonedToUtc } from '../../assets/js/core/core-timezone.js';

globalThis.self = globalThis.self || globalThis;
const iztro = createRequire(import.meta.url)('../../assets/vendor/iztro/iztro.min.js');
_injectIztro(iztro);

const REF_BIRTH = { year: 2027, month: 1, day: 2, hour: 13, minute: 5, gender: 'female' };
const sorted = (a) => [...a].sort();

// ---- 1. 附件命盤（2027-01-02 13:05，女，未時）逐項驗證 ----
const REF_PALACES = {
  巳: {
    name: '命宮', stem: '癸', dir: '南偏東', isSoul: true, isBody: false, isOriginal: false,
    major: [['廉貞', '陷', '忌'], ['貪狼', '陷', '']],
    minor: ['祿存'], adj: ['天官', '副截', '破碎'],
    decadal: [2, 11], yearly: [12, 24, 36, 48, 60], ages: [12, 24, 36, 48, 60],
    gods: ['臨官', '博士', '亡神', '病符'],
  },
  午: {
    name: '父母', stem: '甲', dir: '正南方', isSoul: false, isBody: false, isOriginal: false,
    major: [['巨門', '旺', '']],
    minor: ['擎羊', '地劫'], adj: ['解神', '陰煞'],
    decadal: [112, 121], yearly: [1, 13, 25, 37, 49], ages: [11, 23, 35, 47, 59],
    gods: ['冠帶', '官府', '將星', '歲建'],
  },
  未: {
    name: '福德', stem: '乙', dir: '南偏西', isSoul: false, isBody: true, isOriginal: false,
    major: [['天相', '得', '']],
    minor: [], adj: ['天刑', '天空'],
    decadal: [102, 111], yearly: [2, 14, 26, 38, 50], ages: [10, 22, 34, 46, 58],
    gods: ['沐浴', '伏兵', '攀鞍', '晦氣'],
  },
  申: {
    name: '田宅', stem: '丙', dir: '西偏南', isSoul: false, isBody: false, isOriginal: true,
    major: [['天同', '旺', '祿'], ['天梁', '陷', '']],
    minor: ['火星', '天馬'], adj: ['孤辰'],
    decadal: [92, 101], yearly: [3, 15, 27, 39, 51], ages: [9, 21, 33, 45, 57],
    gods: ['長生', '大耗', '歲驛', '喪門'],
  },
  酉: {
    name: '官祿', stem: '丁', dir: '正西方', isSoul: false, isBody: false, isOriginal: false,
    major: [['武曲', '利', ''], ['七殺', '廟', '']],
    minor: ['天鉞'], adj: ['紅鸞', '封誥'],
    decadal: [82, 91], yearly: [4, 16, 28, 40, 52], ages: [8, 20, 32, 44, 56],
    gods: ['養', '病符', '息神', '貫索'],
  },
  戌: {
    name: '交友', stem: '戊', dir: '西偏北', isSoul: false, isBody: false, isOriginal: false,
    major: [['太陽', '不', '']],
    minor: ['鈴星'], adj: ['天貴', '龍池', '天傷', '天月', '華蓋'],
    decadal: [72, 81], yearly: [5, 17, 29, 41, 53], ages: [7, 19, 31, 43, 55],
    gods: ['胎', '喜神', '華蓋', '官符'],
  },
  亥: {
    name: '遷移', stem: '己', dir: '北偏西', isSoul: false, isBody: false, isOriginal: false,
    major: [],
    minor: ['文曲', '天魁'], adj: ['天姚', '天才', '劫煞', '月德'],
    decadal: [62, 71], yearly: [6, 18, 30, 42, 54], ages: [6, 18, 30, 42, 54],
    gods: ['絕', '飛廉', '劫煞', '小耗'],
  },
  子: {
    name: '疾厄', stem: '庚', dir: '正北方', isSoul: false, isBody: false, isOriginal: false,
    major: [['天機', '廟', '權']],
    minor: ['右弼'], adj: ['八座', '天福', '天使', '天廚', '天哭', '天虛'],
    decadal: [52, 61], yearly: [7, 19, 31, 43, 55], ages: [5, 17, 29, 41, 53],
    gods: ['墓', '奏書', '災煞', '歲破'],
  },
  丑: {
    name: '財帛', stem: '辛', dir: '北偏東', isSoul: false, isBody: false, isOriginal: false,
    major: [['紫微', '廟', ''], ['破軍', '旺', '']],
    minor: [], adj: ['天壽', '台輔', '大耗', '龍德'],
    decadal: [42, 51], yearly: [8, 20, 32, 44, 56], ages: [4, 16, 28, 40, 52],
    gods: ['死', '將軍', '天煞', '龍德'],
  },
  寅: {
    name: '子女', stem: '庚', dir: '東偏北', isSoul: false, isBody: false, isOriginal: false,
    major: [],
    minor: ['左輔'], adj: ['三台', '恩光', '天巫', '旬空', '蜚廉'],
    decadal: [32, 41], yearly: [9, 21, 33, 45, 57], ages: [3, 15, 27, 39, 51],
    gods: ['病', '小耗', '指背', '白虎'],
  },
  卯: {
    name: '夫妻', stem: '辛', dir: '正東方', isSoul: false, isBody: false, isOriginal: false,
    major: [['天府', '得', '']],
    minor: ['文昌'], adj: ['天喜', '副旬', '咸池', '天德'],
    decadal: [22, 31], yearly: [10, 22, 34, 46, 58], ages: [2, 14, 26, 38, 50],
    gods: ['衰', '青龍', '咸池', '天德'],
  },
  辰: {
    name: '兄弟', stem: '壬', dir: '東偏南', isSoul: false, isBody: false, isOriginal: false,
    major: [['太陰', '陷', '']],
    minor: ['陀羅', '地空'], adj: ['鳳閣', '截空', '寡宿', '年解'],
    decadal: [12, 21], yearly: [11, 23, 35, 47, 59], ages: [1, 13, 25, 37, 49],
    gods: ['帝旺', '力士', '月煞', '弔客'],
  },
};

test('附件命盤 2027-01-02 13:05 女未時：基本盤、十二宮全星曜亮度、四組十二神與大小限流年逐項吻合', () => {
  const c = computeZiwei({ ...REF_BIRTH, refDate: '2027-1-2', rules: SCHOOL_PRESETS.wenmo_fuxiang.rules });
  assert.equal(c.yinYangGender, '陽女');
  assert.equal(c.fiveElementsClass, '水二局');
  assert.equal(c.lunarDate, '二〇二六年冬月廿五');
  assert.equal(c.timeName, '未時');
  assert.equal(c.soul, '武曲');
  assert.equal(c.body, '火星');
  assert.equal(c.ziDou, '酉');
  assert.equal(c.originalPalaceName, '田宅');

  // 120°E 基準經線真太陽時為 13:01
  const z = zonedToUtc(2027, 1, 2, 13, 5, 'Asia/Taipei');
  const tst120 = trueSolarWallClock(z.utcMs, 120.0, z.offsetMin);
  assert.equal(tst120.hour, 13);
  assert.equal(tst120.minute, 1);

  for (const [br, exp] of Object.entries(REF_PALACES)) {
    const p = c.palaces.find((x) => x.branch === br);
    assert.ok(p, `缺 ${br} 宮`);
    assert.equal(p.name, exp.name, `${br} 宮名`);
    assert.equal(p.stem, exp.stem, `${br} 宮干`);
    assert.equal(p.direction, exp.dir, `${br} 方位`);
    assert.equal(p.isSoul, exp.isSoul, `${br} 命宮`);
    assert.equal(p.isBody, exp.isBody, `${br} 身宮`);
    assert.equal(p.isOriginal, exp.isOriginal, `${br} 來因宮`);
    assert.deepEqual(p.major.map((s) => [s.name, s.brightness, s.mutagen]), exp.major, `${br} 主星亮度四化`);
    assert.deepEqual(sorted(p.minor.map((s) => s.name)), sorted(exp.minor), `${br} 輔星`);
    assert.deepEqual(sorted(p.adjective), sorted(exp.adj), `${br} 雜曜`);
    assert.deepEqual(p.decadal, exp.decadal, `${br} 大限`);
    assert.deepEqual(p.yearlyAges.slice(0, 5), exp.yearly, `${br} 流年虛歲`);
    assert.deepEqual(p.ages.slice(0, 5), exp.ages, `${br} 小限虛歲`);
    assert.deepEqual([p.changsheng12, p.boshi12, p.jiangqian12, p.suiqian12], exp.gods, `${br} 四組十二神`);
  }

  // 經典 6 顆輔星亮度逐一核對
  const findStar = (name) => c.palaces.flatMap((p) => p.minor).find((s) => s.name === name);
  assert.equal(findStar('文昌').brightness, '利');
  assert.equal(findStar('文昌').mutagen, '科');
  assert.equal(findStar('文曲').brightness, '旺');
  assert.equal(findStar('火星').brightness, '陷');
  assert.equal(findStar('鈴星').brightness, '廟');
  assert.equal(findStar('擎羊').brightness, '陷');
  assert.equal(findStar('陀羅').brightness, '廟');
});

test('附件命盤：離心與向心自化箭頭逐支核對，並釐清庚干陽武府相 vs 陽武陰同的唯一差異', () => {
  const cFuxiang = computeZiwei({ ...REF_BIRTH, rules: SCHOOL_PRESETS.wenmo_fuxiang.rules });
  const outF = cFuxiang.allSelfHua.outward.map((x) => `${x.stemBranch}${x.star}${x.mutagen}`).sort();
  const inF = cFuxiang.allSelfHua.inward.map((x) => `${x.stemBranch}->${x.targetPalaceName}${x.star}${x.mutagen}`).sort();
  assert.deepEqual(outF, ['丙申天同祿', '己亥文曲忌', '癸巳貪狼忌', '辛卯文昌忌'].sort());
  assert.deepEqual(inF, ['乙未->財帛紫微科', '己亥->命宮貪狼權', '戊戌->兄弟太陰權'].sort());

  // 通行庚干陽武陰同：庚寅化忌入對宮丙申天同，多出第 8 支箭頭
  const diff = compareSchools(REF_BIRTH, SCHOOL_PRESETS.wenmo.rules, SCHOOL_PRESETS.wenmo_fuxiang.rules);
  assert.deepEqual(diff.diffs, [{ area: '庚寅向心自化', a: '天同向心忌', b: '無' }]);
});

test('附件命盤：節氣八字四柱、非節氣四柱、8年8月11天起運與八步大運十神完全吻合', () => {
  const c = computeZiwei({ ...REF_BIRTH, rules: SCHOOL_PRESETS.wenmo.rules });
  const bz = computeZiweiBazi({ ...REF_BIRTH, tz: 'Asia/Taipei', lon: 120.0 }, c);
  assert.ok(bz);
  assert.equal(bz.solarStr, '丙午 庚子 辛巳 乙未');
  assert.equal(bz.nonJieqiStr, '丙午 庚子 辛巳 乙未');
  assert.equal(bz.pillarsDiffer, false);
  assert.equal(bz.luck.forward, false);
  assert.equal(`${bz.luck.years}年${bz.luck.months}月${bz.luck.days}天`, '8年8月11天');
  assert.deepEqual(
    bz.luck.steps.map((s) => `${s.gzName}:${s.tenGod}:${s.nominalAge}:${s.startYear}`),
    [
      '己亥:偏印:9:2035', '戊戌:正印:19:2045', '丁酉:七殺:29:2055', '丙申:正官:39:2065',
      '乙未:偏財:49:2075', '甲午:正財:59:2085', '癸巳:食神:69:2095', '壬辰:傷官:79:2105',
    ],
  );
});

test('農曆輸入（2026 年冬月廿五 未時 女）與國曆 2027-01-02 13:05 排出完全相同的命盤', () => {
  const bySolar = computeZiwei({ ...REF_BIRTH, rules: SCHOOL_PRESETS.wenmo.rules });
  const byLunar = computeZiwei({
    year: 2026, month: 11, day: 25, hour: 13, minute: 5, gender: 'female',
    calendar: 'lunar', isLeapMonth: false, rules: SCHOOL_PRESETS.wenmo.rules,
  });
  assert.equal(byLunar.solarDate, bySolar.solarDate);
  assert.equal(byLunar.soulBranch, bySolar.soulBranch);
  assert.equal(byLunar.bodyBranch, bySolar.bodyBranch);
  assert.deepEqual(byLunar.palaces.map((p) => p.major), bySolar.palaces.map((p) => p.major));
  assert.deepEqual(byLunar.palaces.map((p) => p.adjective), bySolar.palaces.map((p) => p.adjective));
});

test('節氣與農曆月交界日（2027-01-06、2027-02-05）：節氣四柱與非節氣四柱正確區分', () => {
  const c1 = computeZiwei({ year: 2027, month: 1, day: 6, hour: 14, minute: 0, gender: 'female', rules: SCHOOL_PRESETS.wenmo.rules });
  const b1 = computeZiweiBazi({ year: 2027, month: 1, day: 6, hour: 14, minute: 0, gender: 'female', tz: 'Asia/Taipei', lon: 120 }, c1);
  assert.equal(b1.solarStr, '丙午 辛丑 乙酉 癸未');
  assert.equal(b1.nonJieqiStr, '丙午 庚子 乙酉 癸未');
  assert.equal(b1.pillarsDiffer, true);

  const c2 = computeZiwei({ year: 2027, month: 2, day: 5, hour: 14, minute: 0, gender: 'female', rules: SCHOOL_PRESETS.wenmo.rules });
  const b2 = computeZiweiBazi({ year: 2027, month: 2, day: 5, hour: 14, minute: 0, gender: 'female', tz: 'Asia/Taipei', lon: 120 }, c2);
  assert.equal(b2.solarStr, '丁未 壬寅 乙卯 癸未');
  assert.equal(b2.nonJieqiStr, '丙午 辛丑 乙卯 癸未');
  assert.equal(b2.pillarsDiffer, true);
});

// ---- 2. 獨立交叉公式與流派隔離驗證 ----
test('古典公式獨立驗證：子斗、正副截空旬空、流年虛歲、年支雜曜全表不變量', () => {
  // 經典例：農曆五月申時生人，子年斗君在辰
  assert.equal(ziDouBranch(5, 8), '辰');
  // 參考盤：農曆冬月(11)未時(7)，子斗在酉
  assert.equal(ziDouBranch(11, 7), '酉');
  // 流年虛歲：12 地支各自起點涵蓋 1..12 無重複
  for (let yb = 0; yb < 12; yb++) {
    const firsts = Array.from({ length: 12 }, (_, b) => yearlyAgesForBranch(b, yb, 1)[0]).sort((a, b) => a - b);
    assert.deepEqual(firsts, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  }
  // 六十甲子正副旬空與截空恆落於不同相鄰兩宮，且陰陽分明
  for (let gz = 0; gz < 60; gz++) {
    const ys = gz % 10; const yb = gz % 12;
    const v = dualVoidStars(ys, yb);
    assert.notEqual(v.jiekongMain, v.jiekongSub);
    assert.notEqual(v.xunkongMain, v.xunkongSub);
    const ex = extraYearlyAdjStars(yb);
    assert.ok(ex.jiesha >= 0 && ex.jiesha < 12 && ex.dahao >= 0 && ex.dahao < 12 && ex.longde >= 0 && ex.longde < 12);
  }
});

test('流派切換不污染全域狀態：依序切換中州／全書／府相後，預設呼叫仍維持通行標準', () => {
  const gengBirth = { year: 1990, month: 6, day: 15, hour: 14, minute: 30, gender: 'female' }; // 庚午年
  const zz = computeZiwei({ ...gengBirth, rules: SCHOOL_PRESETS.zhongzhou.rules });
  const qs = computeZiwei({ ...gengBirth, rules: SCHOOL_PRESETS.quanshu.rules });
  const fx = computeZiwei({ ...gengBirth, rules: SCHOOL_PRESETS.wenmo_fuxiang.rules });
  const defAfter = computeZiwei(gengBirth); // 不傳 rules，須回預設

  assert.deepEqual(zz.birthMutagen.map((m) => m.star), ['太陽', '武曲', '天府', '天同']);
  assert.deepEqual(qs.birthMutagen.map((m) => m.star), ['太陽', '武曲', '天同', '太陰']);
  assert.deepEqual(fx.birthMutagen.map((m) => m.star), ['太陽', '武曲', '天府', '天相']);
  assert.deepEqual(defAfter.birthMutagen.map((m) => m.star), STANDARD_MUTAGENS.庚);
  assert.equal(defAfter.palaces.some((p) => p.name === '僕役'), true);
});

test('排盤規則碼無損往返編解碼（涵蓋所有預設流派與自訂組合）', () => {
  for (const preset of Object.values(SCHOOL_PRESETS)) {
    const norm = normalizeRules({ ...preset.rules, preset: preset.id });
    const code = encodeRuleCode(norm);
    assert.match(code, /^SW-[SZQFT][01][01][0-9A-Z]{3}$/);
    const decoded = decodeRuleCode(code);
    assert.ok(decoded, code);
    assert.equal(decoded.algorithm, norm.algorithm);
    assert.equal(decoded.yearDivide, norm.yearDivide);
    assert.equal(decoded.dayDivide, norm.dayDivide);
    assert.equal(decoded.fixLeap, norm.fixLeap);
    assert.equal(decoded.ageDivide, norm.ageDivide);
    assert.equal(decoded.friendsName, norm.friendsName);
    assert.equal(decoded.voidMode, norm.voidMode);
    assert.equal(decoded.extraAdjStars, norm.extraAdjStars);
    assert.equal(decoded.suiqianSuiPo, norm.suiqianSuiPo);
    assert.deepEqual(decoded.mutagens, norm.mutagens);
  }
  assert.equal(decodeRuleCode('INVALID'), null);
});

// ---- 3. 多層運限疊盤、時辰微調、互動盤面、匯出與 AI 提問 ----
test('多層運限疊盤（大限／小限／流年／流月／流日／流時）與農曆流月列表完整可用', () => {
  const c = computeZiwei({ ...REF_BIRTH, rules: SCHOOL_PRESETS.wenmo.rules });
  const h = computeHoroscopeAt(c, '2035-08-15', 7);
  assert.equal(h.decadal.childhood, false);
  assert.equal(h.decadal.palaceNames.length, 12);
  assert.equal(h.yearly.palaceNames.length, 12);
  assert.equal(h.monthly.palaceNames.length, 12);
  assert.equal(h.daily.palaceNames.length, 12);
  assert.equal(h.hourly.palaceNames.length, 12);
  assert.equal(h.decadal.mutagen.length, 4);
  assert.equal(h.yearly.mutagen.length, 4);
  assert.equal(h.monthly.mutagen.length, 4);
  assert.ok(h.flowDouJun && h.flowDouJun.length === 1);
  assert.ok(Array.isArray(h.mutagenStack));
  const mos = lunarMonthsOfYear(2027);
  assert.equal(mos.length, 12);
});

test('時辰微調（時↑／時↓）跨日跨月跨年正確無誤', () => {
  assert.deepEqual(shiftTimeSlot(2027, 1, 1, 0, 30, -1), { y: 2026, mo: 12, d: 31, h: 22, mi: 30 });
  assert.deepEqual(shiftTimeSlot(2026, 12, 31, 23, 15, 1), { y: 2027, mo: 1, d: 1, h: 1, mi: 15 });
  assert.deepEqual(shiftTimeSlot(2027, 1, 2, 13, 5, -1), { y: 2027, mo: 1, d: 2, h: 11, mi: 5 });
});

test('三模式互動盤面與高解析專業 SVG 皆無 undefined/NaN 且通過嚴格 XML 檢查', () => {
  const c = computeZiwei({ ...REF_BIRTH, refDate: '2027-1-2', rules: SCHOOL_PRESETS.wenmo_fuxiang.rules });
  const bz = computeZiweiBazi({ ...REF_BIRTH, tz: 'Asia/Taipei', lon: 120 }, c);
  for (const mode of ['basic', 'pro', 'research']) {
    for (const theme of ['light', 'dark']) {
      for (const lens of ['sanhe', 'feixing', 'sihua']) {
        const html = renderZiweiBoard(c, { mode, theme, lens, bazi: bz, name: '範例' });
        assert.ok(html.includes('zwb__grid'), `${mode}/${theme}/${lens}`);
        assert.ok(!/undefined|NaN|\[object/.test(html), `${mode}/${theme}/${lens} 不得含異常字串`);
      }
    }
  }
  for (const theme of ['light', 'dark']) {
    const out = buildZiweiProSvg(c, { theme, bazi: bz, name: '範例', trueSolarStr: '2027-01-02 13:01' });
    assert.equal(out.w, 1600);
    assert.equal(out.h, 1720);
    assert.ok(out.svg.startsWith('<svg ') && out.svg.endsWith('</svg>'));
    assert.ok(out.svg.includes('8年 8月 11天') && out.svg.includes('子斗：酉') && out.svg.includes('歲破'));
    assert.ok(!/undefined|NaN|\[object/.test(out.svg));
  }
});

test('文字命盤書、本機命例簿往復、三深度 AI 提問與無禁詞檢查', () => {
  const c = computeZiwei({ ...REF_BIRTH, refDate: '2027-1-2', rules: SCHOOL_PRESETS.wenmo.rules });
  const bz = computeZiweiBazi({ ...REF_BIRTH, tz: 'Asia/Taipei', lon: 120 }, c);
  const h = computeHoroscopeAt(c, '2035-08-15', 7);

  const report = buildZiweiTextReport(c, { name: '小華', bazi: bz, horoscope: h });
  for (const kw of ['陽女', '水二局', '子斗：酉', '來因宮：田宅', '離心自化', '向心自化', '8年 8月 11天', '己亥[偏印]']) {
    assert.ok(report.includes(kw), `文字命盤書缺少：${kw}`);
  }
  const hiddenReport = buildZiweiTextReport(c, { name: '小華', bazi: bz, hidePersonal: true });
  assert.ok(!hiddenReport.includes('小華') && !hiddenReport.includes('2027-01-02'));

  // 模擬本機儲存空間測試命例簿 CRUD＋備份匯出匯入
  const mem = new Map();
  const mockStore = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)) };
  assert.deepEqual(loadCases(mockStore), []);
  const { item } = saveCase({ y: 2027, mo: 1, d: 2, h: 13, mi: 5, gender: 'female', label: '參考盤', cityZh: '台北市' }, mockStore);
  assert.equal(loadCases(mockStore).length, 1);
  const backup = exportCasesText(mockStore);
  clearCases(mockStore);
  assert.equal(loadCases(mockStore).length, 0);
  const imp = importCasesText(backup, mockStore);
  assert.equal(imp.ok, true);
  assert.equal(imp.count, 1);
  deleteCase(item.id, mockStore);
  assert.equal(loadCases(mockStore).length, 0);

  // 三深度 AI 提問：plain／pro／cross
  for (const depth of ['plain', 'pro', 'cross']) {
    const bd = ziweiBriefData(c, { name: '小華', today: '2027-01-02', depth, bazi: bz, activeHoroscope: h, selectedPalaceIndex: 3 });
    const text = buildAiBrief(bd, { today: '2027-01-02', age: 25 });
    for (const bad of ['神準', '命中註定', '大凶', '注定', '一定會', 'prompt', 'JSON', 'Markdown']) {
      assert.ok(!text.includes(bad), `${depth} AI 提問不可含禁詞：${bad}`);
    }
    if (depth === 'pro') assert.ok(text.includes('自化、來因宮與結構線索') && text.includes('目前點選的多層運限疊盤'));
    if (depth === 'cross') assert.ok(text.includes('八字節氣四柱與大運') && text.includes('8年 8月 11天'));
  }
  const qs = ziweiQuickQuestions(c, { selectedPalaceIndex: 3, activeHoroscope: h, bazi: bz, depth: 'cross' });
  assert.ok(qs.length >= 4);
});

test('ziwei/index.html 可見文案不含工程術語與禁詞', () => {
  const html = readFileSync(fileURLToPath(new URL('../../ziwei/index.html', import.meta.url)), 'utf8');
  const body = html.slice(html.indexOf('<main')).replace(/<script[\s\S]*?<\/script>/g, '');
  for (const bad of ['localStorage', 'JSON', 'Markdown', '純前端', 'prompt', 'PNG', 'SVG', '神準', '命中註定', '大凶']) {
    assert.ok(!body.includes(bad), `ziwei/index.html 可見區不可含：${bad}`);
  }
});

test('跨年代 40 組獨立交叉驗證：結構不變量、飛星對偶性、自化對稱性與八字日柱一致', () => {
  const samples = [
    { y: 1905, mo: 3, d: 15, h: 6, mi: 30, gender: 'male' },
    { y: 1912, mo: 10, d: 10, h: 10, mi: 0, gender: 'female' },
    { y: 1925, mo: 1, d: 24, h: 2, mi: 15, gender: 'male' },
    { y: 1938, mo: 7, d: 7, h: 14, mi: 45, gender: 'female' },
    { y: 1949, mo: 12, d: 31, h: 20, mi: 10, gender: 'male' },
    { y: 1955, mo: 5, d: 20, h: 8, mi: 5, gender: 'female' },
    { y: 1962, mo: 2, d: 4, h: 16, mi: 40, gender: 'male' },
    { y: 1968, mo: 8, d: 8, h: 7, mi: 0, gender: 'male' },
    { y: 1973, mo: 4, d: 1, h: 12, mi: 30, gender: 'female' },
    { y: 1977, mo: 11, d: 22, h: 18, mi: 55, gender: 'male' },
    { y: 1981, mo: 2, d: 5, h: 9, mi: 15, gender: 'female' },
    { y: 1984, mo: 6, d: 14, h: 15, mi: 20, gender: 'male' },
    { y: 1987, mo: 9, d: 28, h: 21, mi: 10, gender: 'female' },
    { y: 1990, mo: 6, d: 15, h: 14, mi: 30, gender: 'female' },
    { y: 1993, mo: 1, d: 23, h: 4, mi: 45, gender: 'male' },
    { y: 1996, mo: 2, d: 29, h: 11, mi: 0, gender: 'female' },
    { y: 1999, mo: 12, d: 31, h: 22, mi: 30, gender: 'male' },
    { y: 2000, mo: 1, d: 1, h: 1, mi: 30, gender: 'female' },
    { y: 2002, mo: 8, d: 19, h: 13, mi: 15, gender: 'male' },
    { y: 2005, mo: 3, d: 21, h: 5, mi: 50, gender: 'female' },
    { y: 2008, mo: 10, d: 5, h: 17, mi: 25, gender: 'male' },
    { y: 2011, mo: 4, d: 17, h: 3, mi: 10, gender: 'female' },
    { y: 2014, mo: 11, d: 9, h: 19, mi: 40, gender: 'male' },
    { y: 2017, mo: 7, d: 1, h: 10, mi: 20, gender: 'female' },
    { y: 2020, mo: 6, d: 1, h: 10, mi: 0, gender: 'male' },    // 閏四月上半月
    { y: 2020, mo: 6, d: 10, h: 10, mi: 0, gender: 'female' }, // 閏四月下半月
    { y: 2023, mo: 4, d: 5, h: 16, mi: 0, gender: 'male' },    // 閏二月下半月
    { y: 2024, mo: 2, d: 9, h: 12, mi: 0, gender: 'male' },    // 除夕
    { y: 2024, mo: 2, d: 10, h: 12, mi: 0, gender: 'female' }, // 春節
    { y: 2025, mo: 8, d: 7, h: 14, mi: 0, gender: 'male' },    // 閏六月立秋
    { y: 2026, mo: 5, d: 12, h: 8, mi: 30, gender: 'female' },
    { y: 2027, mo: 1, d: 2, h: 13, mi: 5, gender: 'female' },  // 參考命盤
    { y: 2028, mo: 2, d: 29, h: 15, mi: 45, gender: 'male' },
    { y: 2030, mo: 9, d: 3, h: 6, mi: 10, gender: 'female' },
    { y: 2033, mo: 12, d: 15, h: 11, mi: 50, gender: 'male' },
    { y: 2036, mo: 6, d: 21, h: 16, mi: 5, gender: 'female' },
    { y: 2040, mo: 1, d: 15, h: 2, mi: 40, gender: 'male' },
    { y: 2044, mo: 7, d: 30, h: 20, mi: 0, gender: 'female' },
    { y: 2047, mo: 10, d: 20, h: 9, mi: 15, gender: 'male' },
    { y: 2049, mo: 3, d: 5, h: 18, mi: 30, gender: 'female' },
  ];

  const presetKeys = Object.keys(SCHOOL_PRESETS);
  for (let idx = 0; idx < samples.length; idx++) {
    const raw = samples[idx];
    const s = { year: raw.y, month: raw.mo, day: raw.d, hour: raw.h, minute: raw.mi, gender: raw.gender };
    const presetKey = presetKeys[idx % presetKeys.length];
    const c = computeZiwei({ ...s, refDate: '2027-1-2', rules: SCHOOL_PRESETS[presetKey].rules });
    const bz = computeZiweiBazi({ ...s, tz: 'Asia/Taipei', lon: 120 }, c);

    // 1. 十二宮、十四主星、四化、來因宮不變量
    assert.equal(c.palaces.length, 12);
    const majorCount = c.palaces.reduce((n, p) => n + p.major.length, 0);
    assert.equal(majorCount, 14, `${s.year}-${s.month}-${s.day} 主星數應為 14`);
    const origPalaces = c.palaces.filter((p) => p.isOriginal);
    assert.equal(origPalaces.length, 1, `${s.year}-${s.month}-${s.day} 來因宮應恰好 1 個`);
    assert.ok(['陽男', '陰男', '陽女', '陰女'].includes(c.yinYangGender));

    // 2. 飛星對偶性：每個 p.flying.targets 對應目標宮位的 incoming（且不遺漏不重複）
    let totalFly = 0;
    let totalIn = 0;
    for (const p of c.palaces) {
      assert.equal(p.flying.targets.length, 4);
      totalFly += p.flying.targets.filter((t) => t.palaceIndex >= 0).length;
      totalIn += p.incoming.length;
      for (const f of p.flying.targets) {
        if (f.palaceIndex < 0) continue;
        const dst = c.palaces[f.palaceIndex];
        assert.ok(dst.incoming.some((x) => x.fromIndex === p.index && x.mutagen === f.mutagen && x.star === f.star),
          `${s.year}-${s.month}-${s.day} ${p.name} 飛${f.mutagen}(${f.star}) 未出現在 ${dst.name}.incoming`);
      }
      // 3. 離心／向心自化嚴格對應本宮飛星
      for (const o of p.selfHua.outward) {
        assert.ok(p.flying.targets.some((f) => f.palaceIndex === p.index && f.mutagen === o.mutagen && f.star === o.star));
      }
      for (const iw of p.selfHua.inward) {
        const opp = (p.index + 6) % 12;
        assert.ok(p.flying.targets.some((f) => f.palaceIndex === opp && f.mutagen === iw.mutagen && f.star === iw.star));
      }
    }
    assert.equal(totalFly, totalIn, `${s.year}-${s.month}-${s.day} 全盤飛出總數須等於飛入總數`);

    // 4. 獨立跨引擎交叉驗證：非晚子時（01:00–22:59）iztro 日柱干支 === bazi-pillars 天文日柱干支
    assert.ok(bz, `${s.year}-${s.month}-${s.day} 八字應成功計算`);
    const ziweiDayGZ = c.chineseDate.trim().split(/\s+/)[2];
    const baziDayGZ = bz.pillars.day.ganName + bz.pillars.day.zhiName;
    assert.equal(ziweiDayGZ, baziDayGZ, `${s.year}-${s.month}-${s.day} 紫微日柱 ${ziweiDayGZ} 應與八字天文日柱 ${baziDayGZ} 完全一致`);
  }
});
