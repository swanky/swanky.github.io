// ziwei-engine.js — 紫微斗數排盤隔離層（DOM-free、ES module）。
// 排盤核心交給 vendored iztro 2.5.8（MIT，assets/vendor/iztro/iztro.min.js）：
//   瀏覽器：classic script 先載，掛在全域 self.iztro；
//   Node 測試：經 _injectIztro() 注入同一份檔案（createRequire 載入）。
// 本檔職責：
//   ① 出生時刻（國曆／農曆＋可選真太陽時）＋流派規則 → 安全套用 iztro.astro.config 並還原
//   ② 產出完整標準 chart JSON（十四主星＋輔星＋完整雜曜＋四組十二神＋大小限＋流年虛歲＋子斗＋來因宮＋離心／向心自化＋十二宮宮干飛化＋經典格局偵測）
//   ③ 多層運限疊盤（大限／小限／流年／流月／流日／流時＋疊宮四化交疊分析）
//   ④ 節氣八字整合（重用本站經 golden 驗證的 bazi-pillars／bazi-shishen）與流派差異對照
import {
  STEMS, BRANCHES as RULE_BRANCHES, MUTAGEN_KEYS as RULE_MUTAGEN_KEYS,
  BRANCH_DIRECTION, STANDARD_MUTAGENS, LEGACY_RULES,
  normalizeRules, fullMutagenTable, encodeRuleCode,
  ziDouBranch, douJunBranch, yearlyAgesForBranch, dualVoidStars, extraYearlyAdjStars,
  palaceIndexToBranchIndex,
} from './ziwei-rules.js';
import { computePillarsFromBirth } from '../bazi/bazi-pillars.js';
import { analyzeChart, tenGod } from '../bazi/bazi-shishen.js';
import { GAN, ZHI, GAN_WUXING, ZHI_WUXING, ganOf, zhiOf, tigerStartGan, NAYIN, ganZhiToGz } from '../bazi/bazi-ganzhi.js';

let IZ = null;
export function _injectIztro(lib) { IZ = lib; }
function iz() {
  if (!IZ) IZ = (typeof self !== 'undefined' && self.iztro) || globalThis.iztro || null;
  if (!IZ) throw new ZiweiError('IZTRO_MISSING', '排盤元件未載入，請重新整理頁面再試。');
  return IZ;
}
export const iztroLib = iz; // ziwei-outlook.js 排流年用

export class ZiweiError extends Error {
  constructor(code, messageZh) { super(messageZh); this.code = code; }
}

export const BRANCHES = RULE_BRANCHES;
export const TIME_NAMES = ['早子時', '丑時', '寅時', '卯時', '辰時', '巳時', '午時', '未時', '申時', '酉時', '戌時', '亥時', '晚子時'];
export const MUTAGEN_KEYS = RULE_MUTAGEN_KEYS;

// ---- 時辰 ----
// iztro timeIndex：0＝早子(00:00–00:59)、1＝丑(01–02)…11＝亥(21–22)、12＝晚子(23:00–23:59)。
export function timeIndexOf(hour, minute = 0) {
  const h = ((hour % 24) + 24) % 24;
  void minute;
  if (h === 23) return 12;
  if (h === 0) return 0;
  return Math.floor((h + 1) / 2);
}

// 距離最近時辰交界幾分鐘（交界在奇數整點：01,03,…,23）。用來提醒「出生時間在兩個時辰交界附近」。
export function minutesToTimeBoundary(hour, minute) {
  const t = hour * 60 + minute;
  let best = Infinity;
  for (let b = 60; b <= 24 * 60; b += 120) best = Math.min(best, Math.abs(t - b));
  best = Math.min(best, t + 60); // 前一天 23:00 交界
  return best;
}

// 時辰微調（時↑／時↓ 定盤用）：以 2 小時為步進移動牆鐘時刻，正確處理跨日／跨月／跨年。
export function shiftTimeSlot(y, mo, d, h, mi, deltaSlots) {
  const dt = new Date(Date.UTC(y, mo - 1, d, h, mi) + deltaSlots * 2 * 3600000);
  return {
    y: dt.getUTCFullYear(), mo: dt.getUTCMonth() + 1, d: dt.getUTCDate(),
    h: dt.getUTCHours(), mi: dt.getUTCMinutes(),
  };
}

// ---- 真太陽時（可選）----
// 均時差近似（Spencer 1971，誤差約 ±30 秒），回傳分鐘；dayOfYear 1..366。
export function equationOfTimeMin(dayOfYear) {
  const g = (2 * Math.PI / 365) * (dayOfYear - 1);
  return 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g)
    - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
}

// UTC 毫秒＋出生地東經 → 真太陽時「牆鐘」{year,month,day,hour,minute,correctionMin}。
// 平太陽時＝UTC＋經度×4 分；真太陽時＝平太陽時＋均時差。
export function trueSolarWallClock(utcMs, lonDeg, offsetMin) {
  const lmtMs = utcMs + lonDeg * 4 * 60000;
  const d0 = new Date(lmtMs);
  const startOfYear = Date.UTC(d0.getUTCFullYear(), 0, 1);
  const doy = Math.floor((lmtMs - startOfYear) / 86400000) + 1;
  const eot = equationOfTimeMin(doy);
  const tstMs = lmtMs + eot * 60000;
  const d = new Date(tstMs);
  const clockMs = utcMs + offsetMin * 60000;
  return {
    year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(),
    hour: d.getUTCHours(), minute: d.getUTCMinutes(),
    correctionMin: Math.round((tstMs - clockMs) / 60000),
  };
}

// ---- 安全切換 iztro 全域設定（避免汙染其他頁面或併發測試）----
export function withIztroConfig(rules, fn) {
  const lib = iz();
  const r = normalizeRules(rules);
  const apply = (cfg) => lib.astro.config({
    algorithm: cfg.algorithm,
    mutagens: fullMutagenTable(cfg),
    yearDivide: cfg.yearDivide,
    horoscopeDivide: cfg.horoscopeDivide,
    dayDivide: cfg.dayDivide,
    ageDivide: cfg.ageDivide,
  });
  apply(r);
  try {
    return fn(lib, r);
  } finally {
    apply(LEGACY_RULES);
  }
}

// ---- 內部輔助 ----
const pad = (n) => String(n).padStart(2, '0');
const cleanLunarStr = (s) => String(s || '').replace(/腊/g, '臘');
const cleanStarName = (n) => String(n || '').replace('劫杀', '劫煞').replace('劫殺', '劫煞');

function starObj(s) {
  return {
    name: cleanStarName(s.name),
    brightness: s.brightness || '',
    mutagen: s.mutagen || '',
    type: s.type || '',
  };
}

// 取得某張盤對應的 iztro astrolabe 實例（含設定同步）
function buildAstrolabe(lib, input, rules) {
  const { year, month, day, hour, minute = 0, gender, calendar = 'solar', isLeapMonth = false } = input;
  const timeIndex = input.timeIndex != null ? input.timeIndex : timeIndexOf(hour, minute);
  const fixLeap = rules.fixLeap !== 'current';
  const gZh = gender === 'male' ? '男' : '女';
  if (calendar === 'lunar') {
    const lunarStr = `${year}-${month}-${day}`;
    return { a: lib.astro.byLunar(lunarStr, timeIndex, gZh, !!isLeapMonth, fixLeap, 'zh-TW'), timeIndex };
  }
  const solarStr = `${year}-${month}-${day}`;
  return { a: lib.astro.bySolar(solarStr, timeIndex, gZh, fixLeap, 'zh-TW'), timeIndex };
}

// 雜曜處理：依規則補齊正副截空、正副旬空與經典年支雜曜（劫煞、大耗、龍德）
function enrichAdjectiveStars(rawPalaces, yearStemIdx, yearBranchIdx, rules) {
  const voids = dualVoidStars(yearStemIdx, yearBranchIdx);
  const extra = extraYearlyAdjStars(yearBranchIdx);
  return rawPalaces.map((p, idx) => {
    let names = p.adjectiveStars.map((s) => cleanStarName(s.name));
    if (rules.voidMode === 'dual') {
      // 移除 iztro 原生的截路／空亡／截空／旬空，統一以經典正副規則排入
      names = names.filter((n) => !['截路', '空亡', '截空', '旬空'].includes(n));
      if (idx === voids.jiekongMain) names.push('截空');
      if (idx === voids.jiekongSub) names.push('副截');
      if (idx === voids.xunkongMain) names.push('旬空');
      if (idx === voids.xunkongSub) names.push('副旬');
    }
    if (rules.extraAdjStars) {
      if (idx === extra.jiesha && !names.includes('劫煞')) names.push('劫煞');
      if (idx === extra.dahao && !names.includes('大耗')) names.push('大耗');
      if (idx === extra.longde && !names.includes('龍德')) names.push('龍德');
    }
    return names;
  });
}

// 計算單一宮位的宮干飛化與離心／向心自化
function buildFlyingAndSelfHua(palaces, mutTable, birthMutagen) {
  const birthMap = new Map(birthMutagen.map((m) => [m.star, m.mutagen]));
  const starPalace = new Map();
  for (const p of palaces) {
    for (const s of [...p.major, ...p.minor]) starPalace.set(s.name, p);
  }
  const allOutward = [];
  const allInward = [];
  const matrix = [];

  for (const p of palaces) {
    const four = mutTable[p.stem] || STANDARD_MUTAGENS[p.stem] || [];
    const oppIdx = (p.index + 6) % 12;
    const targets = four.map((star, i) => {
      const m = MUTAGEN_KEYS[i];
      const tp = starPalace.get(star) || null;
      const isSelf = !!tp && tp.index === p.index;
      const isOpposite = !!tp && tp.index === oppIdx;
      return {
        mutagen: m,
        star,
        palaceIndex: tp ? tp.index : -1,
        palaceName: tp ? tp.name : '',
        branch: tp ? tp.branch : '',
        stem: tp ? tp.stem : '',
        isSelf,
        isOpposite,
        oppositeOfTargetIndex: tp ? (tp.index + 6) % 12 : -1,
        oppositeOfTargetName: tp ? palaces[(tp.index + 6) % 12].name : '',
        hitsBirthMutagen: birthMap.get(star) || '',
      };
    });
    const outward = targets.filter((t) => t.isSelf).map((t) => ({ mutagen: t.mutagen, star: t.star }));
    const inward = targets.filter((t) => t.isOpposite).map((t) => ({
      mutagen: t.mutagen, star: t.star,
      targetPalaceIndex: t.palaceIndex, targetPalaceName: t.palaceName,
    }));
    p.flying = { stem: p.stem, targets };
    p.selfHua = { outward, inward };

    for (const o of outward) allOutward.push({ palaceIndex: p.index, palaceName: p.name, stemBranch: p.stem + p.branch, ...o });
    for (const w of inward) allInward.push({ palaceIndex: p.index, palaceName: p.name, stemBranch: p.stem + p.branch, ...w });
    matrix.push({ palaceIndex: p.index, palaceName: p.name, stem: p.stem, branch: p.branch, targets });
  }

  // 也為每宮補上「飛入本宮」的來源（方便宮干飛化面板檢視誰飛來這裡）
  for (const p of palaces) {
    p.incoming = [];
    for (const src of palaces) {
      for (const t of src.flying.targets) {
        if (t.palaceIndex === p.index) {
          p.incoming.push({
            fromIndex: src.index, fromName: src.name, fromStemBranch: src.stem + src.branch,
            mutagen: t.mutagen, star: t.star, isSelf: t.isSelf, isOpposite: t.isOpposite,
          });
        }
      }
    }
  }

  return { allSelfHua: { outward: allOutward, inward: allInward }, flyingMatrix: matrix };
}

// 生年四化：從各星的 mutagen 欄位收集（iztro 已依目前 config 標好）。
function birthMutagenOf(palaces) {
  const out = [];
  for (const p of palaces) {
    for (const s of [...p.major, ...p.minor]) {
      if (s.mutagen) out.push({ star: s.name, mutagen: s.mutagen, palace: p.name, palaceIndex: p.index });
    }
  }
  out.sort((x, y) => MUTAGEN_KEYS.indexOf(x.mutagen) - MUTAGEN_KEYS.indexOf(y.mutagen));
  return out;
}

// 非節氣四柱（農曆年干支＋農曆月五虎遁＋日干支＋時干支）
function nonJieqiChineseDateOf(a, lunarRaw, dayGzStr, hourGzStr) {
  const yStem = STEMS[((lunarRaw.lunarYear - 4) % 10 + 10) % 10];
  const yBranch = BRANCHES[((lunarRaw.lunarYear - 4) % 12 + 12) % 12];
  const yStemIdx = STEMS.indexOf(yStem);
  const mOffset = (lunarRaw.lunarMonth - 1) % 12;
  const mStem = STEMS[(tigerStartGan(yStemIdx) + mOffset) % 10];
  const mBranch = BRANCHES[(2 + mOffset) % 12];
  void a;
  return `${yStem}${yBranch} ${mStem}${mBranch} ${dayGzStr} ${hourGzStr}`;
}

// ---- 經典格局偵測（純規則可核對、標明條件、不斷吉凶）----
export function detectPatterns(chart) {
  const P = chart.palaces;
  const soul = P.find((p) => p.isSoul);
  if (!soul) return [];
  const sf = sanFangSiZheng(soul.index);
  const opp = P[sf.opposite];
  const triA = P[sf.trineA];
  const triB = P[sf.trineB];
  const four = [soul, opp, triA, triB];
  const prevP = P[(soul.index + 11) % 12];
  const nextP = P[(soul.index + 1) % 12];

  const namesOf = (p) => [...p.major, ...p.minor].map((s) => s.name);
  const majorOf = (p) => p.major.map((s) => s.name);
  const fourNames = new Set(four.flatMap(namesOf));
  const fourMajors = new Set(four.flatMap(majorOf));
  const soulMajors = majorOf(soul);
  const oppMajors = majorOf(opp);
  const patterns = [];

  const add = (id, name, category, basis) => patterns.push({ id, name, category, basis });

  if (!soulMajors.length) {
    add('empty-soul', '命無正曜（空宮借星）', '星系結構', `命宮（${soul.branch}）無主星，對宮遷移（${opp.branch}）坐${oppMajors.join('、') || '無主星'}`);
  }
  if (soulMajors.includes('紫微') && soulMajors.includes('天府')) {
    add('zifu-tonggong', '紫府同宮', '主星組合', `命宮（${soul.branch}）紫微與天府同坐`);
  } else if (fourMajors.has('紫微') && fourMajors.has('天府') && (soulMajors.includes('紫微') || soulMajors.includes('天府'))) {
    add('zifu-chaoyuan', '紫府朝垣', '主星組合', `紫微與天府於命宮三方四正會照`);
  }
  if (['七殺', '破軍', '貪狼'].every((s) => fourMajors.has(s)) && soulMajors.some((s) => ['七殺', '破軍', '貪狼'].includes(s))) {
    add('shapolang', '殺破狼格', '星系結構', `命宮坐${soulMajors.join('、')}，三合會齊七殺、破軍、貪狼`);
  }
  if (['天機', '太陰', '天同', '天梁'].every((s) => fourMajors.has(s))) {
    add('jiyuetongliang', '機月同梁格', '星系結構', `命宮三方四正會齊天機、太陰、天同、天梁四星`);
  }
  if (soulMajors.includes('廉貞') && soulMajors.includes('貪狼')) {
    add('liantan', '廉貪同宮（巳亥）', '主星組合', `廉貞、貪狼同坐命宮（${soul.branch}）`);
  }
  if (soulMajors.includes('紫微') && soulMajors.includes('破軍')) {
    add('zipo', '紫破同宮（丑未）', '主星組合', `紫微、破軍同坐命宮（${soul.branch}）`);
  }
  if (fourMajors.has('天府') && fourMajors.has('天相') && (soulMajors.includes('天府') || soulMajors.includes('天相') || !soulMajors.length)) {
    add('fuxiang', '府相朝垣', '星系結構', `天府與天相於命宮三方四正相互拱照`);
  }
  // 明珠出海：命宮在未無主星，對宮同巨在丑，太陽在卯、太陰在亥三合會照
  const sunP = P.find((p) => majorOf(p).includes('太陽'));
  const moonP = P.find((p) => majorOf(p).includes('太陰'));
  if (soul.branch === '未' && !soulMajors.length && sunP && sunP.branch === '卯' && moonP && moonP.branch === '亥') {
    add('mingzhu', '明珠出海', '經典格局', '命宮在未空宮，太陽在卯、太陰在亥於三方旺地拱照');
  } else if (sunP && moonP && ['辰', '巳', '午', '卯'].includes(sunP.branch) && ['酉', '戌', '亥', '子'].includes(moonP.branch) && fourMajors.has('太陽') && fourMajors.has('太陰')) {
    add('riyue-bingming', '日月並明', '經典格局', `太陽在${sunP.branch}（旺地）、太陰在${moonP.branch}（旺地）並會命宮三方四正`);
  }
  // 君臣慶會：紫微坐命且三方四正見左輔＋右弼（或文昌＋文曲）
  if (soulMajors.includes('紫微') && ((fourNames.has('左輔') && fourNames.has('右弼')) || (fourNames.has('文昌') && fourNames.has('文曲')))) {
    add('junchen', '君臣慶會', '吉輔格局', '紫微坐命且三方四正會見輔弼或昌曲成對');
  }
  // 三奇嘉會：命宮三方四正會齊生年化祿、化權、化科
  const fourMuts = new Set(four.flatMap((p) => [...p.major, ...p.minor].map((s) => s.mutagen).filter(Boolean)));
  if (fourMuts.has('祿') && fourMuts.has('權') && fourMuts.has('科')) {
    add('sanqi', '三奇嘉會', '四化格局', '命宮三方四正同時會齊生年化祿、化權、化科');
  }
  // 雙祿交流：生年化祿與祿存同在命宮三方四正
  if (fourMuts.has('祿') && fourNames.has('祿存')) {
    add('shuanglu', '雙祿交流', '四化格局', '命宮三方四正同時會見生年化祿與祿存星');
  }
  // 祿馬交馳：全盤任一宮祿存與天馬同宮或命宮三方會見
  const lumaSame = P.find((p) => namesOf(p).includes('祿存') && namesOf(p).includes('天馬'));
  if (lumaSame) {
    add('luma-same', '祿馬同宮', '財動格局', `祿存與天馬同坐${lumaSame.name}（${lumaSame.branch}）`);
  } else if (fourNames.has('祿存') && fourNames.has('天馬')) {
    add('luma-sf', '祿馬交馳', '財動格局', '命宮三方四正會見祿存與天馬');
  }
  // 坐貴向貴：天魁天鉞分坐命遷
  if ((namesOf(soul).includes('天魁') && namesOf(opp).includes('天鉞')) || (namesOf(soul).includes('天鉞') && namesOf(opp).includes('天魁'))) {
    add('zuogui', '坐貴向貴', '吉輔格局', `天魁、天鉞分坐命宮（${soul.branch}）與遷移宮（${opp.branch}）`);
  }
  // 火貪／鈴貪：火星或鈴星與貪狼同宮或三合
  const tanP = P.find((p) => majorOf(p).includes('貪狼'));
  if (tanP) {
    const tanSf = sanFangSiZheng(tanP.index);
    const tanNames = namesOf(tanP);
    if (tanNames.includes('火星')) add('huotan', '火貪同宮', '爆發格局', `火星與貪狼同坐${tanP.name}（${tanP.branch}）`);
    else if (tanNames.includes('鈴星')) add('lingtan', '鈴貪同宮', '爆發格局', `鈴星與貪狼同坐${tanP.name}（${tanP.branch}）`);
    else if ([P[tanSf.opposite], P[tanSf.trineA], P[tanSf.trineB]].some((p) => namesOf(p).includes('火星') || namesOf(p).includes('鈴星'))) {
      add('huoling-tan', '火鈴會貪', '爆發格局', `貪狼在${tanP.name}（${tanP.branch}），三方四正會見火星或鈴星`);
    }
  }
  // 空劫夾命
  const prevN = namesOf(prevP); const nextN = namesOf(nextP);
  if ((prevN.includes('地空') && nextN.includes('地劫')) || (prevN.includes('地劫') && nextN.includes('地空'))) {
    add('kongjie-jia', '空劫夾命', '夾宮結構', `地空與地劫分居命宮兩側（${prevP.name}、${nextP.name}）`);
  }
  // 左右夾命／昌曲夾命
  if ((prevN.includes('左輔') && nextN.includes('右弼')) || (prevN.includes('右弼') && nextN.includes('左輔'))) {
    add('zuoyou-jia', '左右夾命', '夾宮結構', `左輔與右弼分居命宮兩側（${prevP.name}、${nextP.name}）`);
  }
  if ((prevN.includes('文昌') && nextN.includes('文曲')) || (prevN.includes('文曲') && nextN.includes('文昌'))) {
    add('changqu-jia', '昌曲夾命', '夾宮結構', `文昌與文曲分居命宮兩側（${prevP.name}、${nextP.name}）`);
  }
  return patterns;
}

// ---- 主排盤 ----
// input: { year, month, day, hour, minute, gender: 'male'|'female', refDate?, refTimeIndex?, calendar?: 'solar'|'lunar', isLeapMonth?, rules? }
export function computeZiwei(input) {
  const { year, month, day, hour, minute = 0, gender, refDate, refTimeIndex, calendar = 'solar', isLeapMonth = false } = input;
  if (!year || !month || !day || hour == null) throw new ZiweiError('INPUT', '請填入完整的出生日期與時間。');
  if (gender !== 'male' && gender !== 'female') throw new ZiweiError('GENDER', '紫微斗數排盤需要選擇性別。');

  const rules = input.rules ? normalizeRules(input.rules) : { ...LEGACY_RULES, mutagens: {} };
  const mutTable = fullMutagenTable(rules);

  return withIztroConfig(rules, (lib, appliedRules) => {
    const { a, timeIndex } = buildAstrolabe(lib, { year, month, day, hour, minute, gender, calendar, isLeapMonth }, appliedRules);
    const cdParts = String(a.chineseDate || '').trim().split(/\s+/);
    const yGZ = cdParts[0] || '';
    const yStem = yGZ[0] || '甲';
    const yBranch = yGZ[1] || '子';
    const yearStemIdx = Math.max(0, STEMS.indexOf(yStem));
    const yearBranchIdx = Math.max(0, BRANCHES.indexOf(yBranch));
    const isYangYear = yearStemIdx % 2 === 0;
    const yinYangGender = `${isYangYear ? '陽' : '陰'}${gender === 'male' ? '男' : '女'}`;

    const lunarRaw = a.rawDates && a.rawDates.lunarDate ? a.rawDates.lunarDate : { lunarYear: year, lunarMonth: month, lunarDay: day, isLeap: false };
    // 閏月下半月對子斗與安命宮同步進位
    const effectiveLunarMonth = lunarRaw.lunarMonth + (lunarRaw.isLeap && appliedRules.fixLeap !== 'current' && lunarRaw.lunarDay > 15 ? 1 : 0);
    const adjLunarMonth = ((effectiveLunarMonth - 1) % 12) + 1;
    const hourBranchIdx = timeIndex === 12 ? 0 : timeIndex;
    const ziDou = ziDouBranch(adjLunarMonth, hourBranchIdx);

    const adjByPalace = enrichAdjectiveStars(a.palaces, yearStemIdx, yearBranchIdx, appliedRules);

    const palaces = a.palaces.map((p, idx) => {
      const displayName = p.name === '僕役' && appliedRules.friendsName === '交友' ? '交友' : p.name;
      const bIdx = palaceIndexToBranchIndex(p.index);
      const suiqianRaw = p.suiqian12 || '';
      const suiqian12 = appliedRules.suiqianSuiPo && suiqianRaw === '大耗' ? '歲破' : suiqianRaw;
      return {
        index: p.index,
        name: displayName,
        canonicalName: p.name,
        stem: p.heavenlyStem,
        branch: p.earthlyBranch,
        direction: BRANCH_DIRECTION[p.earthlyBranch] || '',
        isBody: !!p.isBodyPalace,
        isSoul: p.name === '命宮',
        isOriginal: !!p.isOriginalPalace,
        major: p.majorStars.map(starObj),
        minor: p.minorStars.map(starObj),
        adjective: adjByPalace[idx],
        decadal: p.decadal ? [p.decadal.range[0], p.decadal.range[1]] : null,
        ages: Array.isArray(p.ages) ? [...p.ages] : [],
        yearlyAges: yearlyAgesForBranch(bIdx, yearBranchIdx, 5),
        changsheng12: p.changsheng12 || '',
        boshi12: p.boshi12 || '',
        jiangqian12: cleanStarName(p.jiangqian12 || ''),
        suiqian12,
      };
    });

    const birthMutagen = birthMutagenOf(palaces);
    const { allSelfHua, flyingMatrix } = buildFlyingAndSelfHua(palaces, mutTable, birthMutagen);
    const origPalace = palaces.find((p) => p.isOriginal) || null;
    const solarParts = String(a.solarDate || `${year}-${month}-${day}`).split('-').map(Number);
    const solarDate = `${solarParts[0]}-${pad(solarParts[1])}-${pad(solarParts[2])}`;

    const chart = {
      engine: 'iztro',
      engineVersion: '2.5.8',
      input: {
        year: solarParts[0], month: solarParts[1], day: solarParts[2],
        hour, minute, gender, timeIndex, calendar, isLeapMonth: !!isLeapMonth,
      },
      rules: appliedRules,
      ruleCode: encodeRuleCode(appliedRules),
      solarDate,
      lunarDate: cleanLunarStr(a.lunarDate),
      lunarRaw: {
        lunarYear: lunarRaw.lunarYear,
        lunarMonth: lunarRaw.lunarMonth,
        lunarDay: lunarRaw.lunarDay,
        isLeap: !!lunarRaw.isLeap,
      },
      chineseDate: a.chineseDate,
      nonJieqiChineseDate: nonJieqiChineseDateOf(a, lunarRaw, cdParts[2] || '', cdParts[3] || ''),
      timeName: a.time,
      timeRange: a.timeRange,
      zodiac: a.zodiac,
      yinYangGender,
      fiveElementsClass: a.fiveElementsClass,
      soul: a.soul,
      body: a.body,
      ziDou,
      soulBranch: a.earthlyBranchOfSoulPalace,
      bodyBranch: a.earthlyBranchOfBodyPalace,
      originalPalaceIndex: origPalace ? origPalace.index : -1,
      originalPalaceName: origPalace ? origPalace.name : '',
      palaces,
      birthMutagen,
      allSelfHua,
      flyingMatrix,
      patterns: [],
      horoscope: null,
    };

    chart.patterns = detectPatterns(chart);

    if (refDate) {
      const rti = refTimeIndex != null ? refTimeIndex : timeIndex;
      chart.horoscope = buildHoroscopeResult(a, chart, refDate, rti, appliedRules);
    }
    return chart;
  });
}

// 星名 → 落在本命哪一宮（找不到回 null，例如流年才有的星）。
export function palaceOfStar(chart, starName) {
  for (const p of chart.palaces) {
    if ([...p.major, ...p.minor].some((s) => s.name === starName)) return p;
  }
  return null;
}

function mutagenList(chart, names) {
  return (names || []).map((rawStar, i) => {
    const star = cleanStarName(rawStar);
    const p = palaceOfStar(chart, star);
    return { star, mutagen: MUTAGEN_KEYS[i], palace: p ? p.name : '', palaceIndex: p ? p.index : -1 };
  });
}

function mapPalaceNames(names, rules) {
  return (names || []).map((n) => (n === '僕役' && rules.friendsName === '交友' ? '交友' : n));
}

function mapHoroscopeStars(starsArr) {
  return (starsArr || []).map((list) => (list || []).map((s) => ({
    name: cleanStarName(s.name),
    type: s.type || '',
    scope: s.scope || '',
  })));
}

function buildHoroscopeResult(a, chart, refDate, timeIndex, rules) {
  const h = a.horoscope(refDate, timeIndex);
  const dIdx = h.decadal.index;
  const yIdx = h.yearly.index;
  const aIdx = h.age ? h.age.index : -1;
  const mIdx = h.monthly ? h.monthly.index : -1;
  const dyIdx = h.daily ? h.daily.index : -1;
  const hrIdx = h.hourly ? h.hourly.index : -1;
  const age = h.age ? h.age.nominalAge : null;
  const range = chart.palaces[dIdx] ? chart.palaces[dIdx].decadal : null;
  // 還沒到第一個大限時，iztro 給的是「童限」那一宮；它的歲數範圍不是現在的歲數，不能當成目前大限
  const childhood = age != null && !!range && age < range[0];
  const firstAge = Math.min(...chart.palaces.map((p) => (p.decadal ? p.decadal[0] : Infinity)));

  const decPalaceNames = mapPalaceNames(h.decadal.palaceNames, rules);
  const yrPalaceNames = mapPalaceNames(h.yearly.palaceNames, rules);
  const agePalaceNames = h.age ? mapPalaceNames(h.age.palaceNames, rules) : [];
  const moPalaceNames = h.monthly ? mapPalaceNames(h.monthly.palaceNames, rules) : [];
  const dyPalaceNames = h.daily ? mapPalaceNames(h.daily.palaceNames, rules) : [];
  const hrPalaceNames = h.hourly ? mapPalaceNames(h.hourly.palaceNames, rules) : [];

  const decMut = mutagenList(chart, h.decadal.mutagen);
  const ageMut = h.age ? mutagenList(chart, h.age.mutagen) : [];
  const yrMut = mutagenList(chart, h.yearly.mutagen);
  const moMut = h.monthly ? mutagenList(chart, h.monthly.mutagen) : [];
  const dyMut = h.daily ? mutagenList(chart, h.daily.mutagen) : [];
  const hrMut = h.hourly ? mutagenList(chart, h.hourly.mutagen) : [];

  const yBranchIdx = BRANCHES.indexOf(h.yearly.earthlyBranch);
  const lr = chart.lunarRaw || { lunarMonth: 1, lunarDay: 1, isLeap: false };
  const effMo = ((lr.lunarMonth + (lr.isLeap && rules.fixLeap !== 'current' && lr.lunarDay > 15 ? 1 : 0) - 1) % 12) + 1;
  const hBranchIdx = chart.input.timeIndex === 12 ? 0 : chart.input.timeIndex;
  const flowDouJun = yBranchIdx >= 0 ? douJunBranch(yBranchIdx, effMo, hBranchIdx) : '';

  // 疊宮四化交疊分析（生年＋大限＋流年＋流月）
  const stackItems = [
    ...chart.birthMutagen.map((m) => ({ ...m, layer: '生年', layerKey: 'origin' })),
    ...decMut.map((m) => ({ ...m, layer: childhood ? '童限' : '大限', layerKey: 'decadal' })),
    ...yrMut.map((m) => ({ ...m, layer: '流年', layerKey: 'yearly' })),
    ...moMut.map((m) => ({ ...m, layer: '流月', layerKey: 'monthly' })),
  ].filter((m) => m.palaceIndex >= 0);

  const mutagenStack = [];
  for (let i = 0; i < 12; i++) {
    const on = stackItems.filter((x) => x.palaceIndex === i);
    if (on.length < 2) continue;
    const lus = on.filter((x) => x.mutagen === '祿');
    const jis = on.filter((x) => x.mutagen === '忌');
    let tag = '多層四化疊聚';
    if (lus.length >= 2 && jis.length >= 1) tag = '祿忌交織疊聚';
    else if (jis.length >= 2) tag = '雙忌／多忌疊聚';
    else if (lus.length >= 2) tag = '雙祿／多祿疊聚';
    else if (lus.length >= 1 && jis.length >= 1) tag = '祿忌同宮';
    mutagenStack.push({
      palaceIndex: i,
      palaceName: chart.palaces[i].name,
      stemBranch: chart.palaces[i].stem + chart.palaces[i].branch,
      tag,
      items: on,
    });
  }

  return {
    refDate,
    refTimeIndex: timeIndex,
    solarDate: h.solarDate || refDate,
    lunarDate: cleanLunarStr(h.lunarDate || ''),
    nominalAge: age,
    flowDouJun,
    decadal: {
      palaceIndex: dIdx,
      palace: chart.palaces[dIdx] ? chart.palaces[dIdx].name : '',
      range: childhood ? null : range,
      childhood,
      firstAge,
      stemBranch: h.decadal.heavenlyStem + h.decadal.earthlyBranch,
      stem: h.decadal.heavenlyStem,
      branch: h.decadal.earthlyBranch,
      mutagen: decMut,
      palaceNames: decPalaceNames,
      stars: mapHoroscopeStars(h.decadal.stars),
      spousePalaceIndex: h.decadal.palaceNames.indexOf('夫妻'),
    },
    age: h.age ? {
      palaceIndex: aIdx,
      nominalAge: h.age.nominalAge,
      palace: chart.palaces[aIdx] ? chart.palaces[aIdx].name : '',
      stemBranch: h.age.heavenlyStem + h.age.earthlyBranch,
      stem: h.age.heavenlyStem,
      branch: h.age.earthlyBranch,
      mutagen: ageMut,
      palaceNames: agePalaceNames,
    } : null,
    yearly: {
      palaceIndex: yIdx,
      palace: chart.palaces[yIdx] ? chart.palaces[yIdx].name : '',
      stemBranch: h.yearly.heavenlyStem + h.yearly.earthlyBranch,
      stem: h.yearly.heavenlyStem,
      branch: h.yearly.earthlyBranch,
      mutagen: yrMut,
      palaceNames: yrPalaceNames,
      stars: mapHoroscopeStars(h.yearly.stars),
      yearlyDecStar: h.yearly.yearlyDecStar ? {
        suiqian12: (h.yearly.yearlyDecStar.suiqian12 || []).map((x) => (rules.suiqianSuiPo && x === '大耗' ? '歲破' : x)),
        jiangqian12: (h.yearly.yearlyDecStar.jiangqian12 || []).map(cleanStarName),
      } : null,
    },
    monthly: h.monthly ? {
      palaceIndex: mIdx,
      palace: chart.palaces[mIdx] ? chart.palaces[mIdx].name : '',
      stemBranch: h.monthly.heavenlyStem + h.monthly.earthlyBranch,
      stem: h.monthly.heavenlyStem,
      branch: h.monthly.earthlyBranch,
      mutagen: moMut,
      palaceNames: moPalaceNames,
      stars: mapHoroscopeStars(h.monthly.stars),
    } : null,
    daily: h.daily ? {
      palaceIndex: dyIdx,
      palace: chart.palaces[dyIdx] ? chart.palaces[dyIdx].name : '',
      stemBranch: h.daily.heavenlyStem + h.daily.earthlyBranch,
      stem: h.daily.heavenlyStem,
      branch: h.daily.earthlyBranch,
      mutagen: dyMut,
      palaceNames: dyPalaceNames,
      stars: mapHoroscopeStars(h.daily.stars),
    } : null,
    hourly: h.hourly ? {
      palaceIndex: hrIdx,
      palace: chart.palaces[hrIdx] ? chart.palaces[hrIdx].name : '',
      stemBranch: h.hourly.heavenlyStem + h.hourly.earthlyBranch,
      stem: h.hourly.heavenlyStem,
      branch: h.hourly.earthlyBranch,
      timeName: TIME_NAMES[timeIndex] || '',
      mutagen: hrMut,
      palaceNames: hrPalaceNames,
      stars: mapHoroscopeStars(h.hourly.stars),
    } : null,
    mutagenStack,
  };
}

// 針對既有命盤計算任意日期時間的多層運限疊盤（遵循該命盤的流派設定）
export function computeHoroscopeAt(chart, refDate, refTimeIndex) {
  const rules = normalizeRules(chart.rules);
  const ti = refTimeIndex != null ? refTimeIndex : chart.input.timeIndex;
  return withIztroConfig(rules, (lib, appliedRules) => {
    const { a } = buildAstrolabe(lib, {
      year: chart.input.year, month: chart.input.month, day: chart.input.day,
      hour: chart.input.hour, minute: chart.input.minute,
      gender: chart.input.gender, timeIndex: chart.input.timeIndex,
      calendar: 'solar',
    }, appliedRules);
    return buildHoroscopeResult(a, chart, refDate, ti, appliedRules);
  });
}

// 依某農曆年取得該年 12 個流月的國曆代表日（農曆每月 15 日，保證落於該農曆月內）
export function lunarMonthsOfYear(lunarYear) {
  const lib = iz();
  const months = [];
  for (let m = 1; m <= 12; m++) {
    try {
      const a1 = lib.astro.byLunar(`${lunarYear}-${m}-1`, 6, '男', false, true, 'zh-TW');
      const a15 = lib.astro.byLunar(`${lunarYear}-${m}-15`, 6, '男', false, true, 'zh-TW');
      months.push({ lunarMonth: m, startSolar: a1.solarDate, midSolar: a15.solarDate });
    } catch { /* 極端年份略過 */ }
  }
  return months;
}

// ---- 八字整合（沿用本站經 golden 驗證的 bazi-pillars + bazi-shishen）----
function parseChinesePillars(str) {
  const parts = String(str || '').trim().split(/\s+/);
  const keys = ['year', 'month', 'day', 'hour'];
  const out = {};
  keys.forEach((k, i) => {
    const s = parts[i] || '';
    const g = GAN.indexOf(s[0]);
    const z = ZHI.indexOf(s[1]);
    const gz = g >= 0 && z >= 0 ? ganZhiToGz(g, z) : -1;
    out[k] = g >= 0 && z >= 0 ? {
      gan: g, zhi: z, ganName: GAN[g], zhiName: ZHI[z],
      ganWuxing: GAN_WUXING[g], zhiWuxing: ZHI_WUXING[z],
      nayin: gz >= 0 ? NAYIN[gz] : '',
    } : null;
  });
  return out;
}

// 整合節氣四柱＋非節氣四柱＋十神＋五行＋精確「X年Y月Z天」起運與 8 步八字大運
// 若天文引擎未載入（如部分純紫微 Node 測試），回傳 null 不報錯。
export function computeZiweiBazi(birthInput, chart) {
  try {
    const tz = (birthInput.city && birthInput.city.tz) || birthInput.tz || 'Asia/Taipei';
    const lon = birthInput.city && birthInput.city.lon != null ? birthInput.city.lon : (birthInput.lon != null ? birthInput.lon : 120.0);
    const rules = chart && chart.rules ? chart.rules : LEGACY_RULES;
    const dayBoundary = rules.dayDivide === 'current' ? 'late-zi' : 'zi23';
    const bz = computePillarsFromBirth({
      year: birthInput.y != null ? birthInput.y : birthInput.year,
      month: birthInput.mo != null ? birthInput.mo : birthInput.month,
      day: birthInput.d != null ? birthInput.d : birthInput.day,
      hour: birthInput.h != null ? birthInput.h : birthInput.hour,
      minute: birthInput.mi != null ? birthInput.mi : (birthInput.minute || 0),
      tz,
      gender: birthInput.gender,
      dayBoundary,
      trueSolarTime: !!birthInput.useTrueSolar,
      lon,
      luckSteps: 9,
    });
    const analysis = analyzeChart(bz.pillars);
    const dd = bz.luck.deltaDays || 0;
    // 傳統精確折算法：3 天＝1 年、1 天＝4 個月、1 時辰(2h)＝10 天（即 1 小時＝5 天）
    const startYears = Math.floor(dd / 3);
    const remDays = dd - startYears * 3;
    const startMonths = Math.floor(remDays * 4);
    const remHours = (remDays * 4 - startMonths) * 6;
    const startDays = Math.round(remHours * 5);
    let adjY = startYears; let adjM = startMonths; let adjD = startDays;
    if (adjD >= 30) { adjD -= 30; adjM += 1; }
    if (adjM >= 12) { adjM -= 12; adjY += 1; }

    const bYear = birthInput.y != null ? birthInput.y : birthInput.year;
    const bMonth = birthInput.mo != null ? birthInput.mo : birthInput.month;
    const bDay = birthInput.d != null ? birthInput.d : birthInput.day;
    const exactStartDate = new Date(Date.UTC(bYear + adjY, bMonth - 1 + adjM, bDay + adjD));
    const exactStartYear = exactStartDate.getUTCFullYear();
    const nominalStartAge = exactStartYear - bYear + 1;

    const dayGan = bz.pillars.day.gan;
    const luckSteps = bz.luck.steps.slice(0, 8).map((st, idx) => ({
      index: idx,
      gz: st.gz,
      gan: st.gan,
      zhi: st.zhi,
      ganName: st.ganName,
      zhiName: st.zhiName,
      gzName: st.ganName + st.zhiName,
      ganWuxing: GAN_WUXING[st.gan],
      zhiWuxing: ZHI_WUXING[st.zhi],
      tenGod: tenGod(dayGan, st.gan),
      nominalAge: nominalStartAge + idx * 10,
      startYear: exactStartYear + idx * 10,
      endYear: exactStartYear + idx * 10 + 9,
    }));

    const nonJieqi = chart ? parseChinesePillars(chart.nonJieqiChineseDate || chart.chineseDate) : null;
    const solarStr = ['year', 'month', 'day', 'hour'].map((k) => bz.pillars[k] ? bz.pillars[k].ganName + bz.pillars[k].zhiName : '').join(' ');
    const nonJieqiStr = nonJieqi ? ['year', 'month', 'day', 'hour'].map((k) => nonJieqi[k] ? nonJieqi[k].ganName + nonJieqi[k].zhiName : '').join(' ') : '';

    return {
      pillars: bz.pillars,
      nonJieqiPillars: nonJieqi,
      solarStr,
      nonJieqiStr,
      pillarsDiffer: Boolean(nonJieqiStr && solarStr !== nonJieqiStr),
      meta: bz.meta,
      analysis,
      luck: {
        forward: bz.luck.forward,
        deltaDays: dd,
        years: adjY,
        months: adjM,
        days: adjD,
        exactStartDate: exactStartDate.toISOString().slice(0, 10),
        exactStartYear,
        nominalStartAge,
        steps: luckSteps,
      },
    };
  } catch {
    return null;
  }
}

// ---- 流派差異即時對照（研究模式核心工具）----
export function compareSchools(input, rulesA, rulesB) {
  const chartA = computeZiwei({ ...input, rules: rulesA });
  const chartB = computeZiwei({ ...input, rules: rulesB });
  const diffs = [];

  if (chartA.soul !== chartB.soul) diffs.push({ area: '命主', a: chartA.soul, b: chartB.soul });
  if (chartA.body !== chartB.body) diffs.push({ area: '身主', a: chartA.body, b: chartB.body });
  if (chartA.fiveElementsClass !== chartB.fiveElementsClass) diffs.push({ area: '五行局', a: chartA.fiveElementsClass, b: chartB.fiveElementsClass });
  if (chartA.soulBranch !== chartB.soulBranch) diffs.push({ area: '命宮位置', a: chartA.soulBranch, b: chartB.soulBranch });

  const bmA = chartA.birthMutagen.map((m) => `${m.star}化${m.mutagen}(${m.palace})`).join('、');
  const bmB = chartB.birthMutagen.map((m) => `${m.star}化${m.mutagen}(${m.palace})`).join('、');
  if (bmA !== bmB) diffs.push({ area: '生年四化', a: bmA, b: bmB });

  for (let i = 0; i < 12; i++) {
    const pA = chartA.palaces[i]; const pB = chartB.palaces[i];
    if (pA.name !== pB.name) diffs.push({ area: `${pA.branch}宮名`, a: pA.name, b: pB.name });
    const adjA = [...pA.adjective].sort().join('、');
    const adjB = [...pB.adjective].sort().join('、');
    if (adjA !== adjB) diffs.push({ area: `${pA.branch}宮雜曜`, a: adjA || '無', b: adjB || '無' });
    if (pA.suiqian12 !== pB.suiqian12) diffs.push({ area: `${pA.branch}宮歲前十二神`, a: pA.suiqian12, b: pB.suiqian12 });
    const outA = pA.selfHua.outward.map((x) => `${x.star}自化${x.mutagen}`).join('、');
    const outB = pB.selfHua.outward.map((x) => `${x.star}自化${x.mutagen}`).join('、');
    if (outA !== outB) diffs.push({ area: `${pA.stem}${pA.branch}離心自化`, a: outA || '無', b: outB || '無' });
    const inA = pA.selfHua.inward.map((x) => `${x.star}向心${x.mutagen}`).join('、');
    const inB = pB.selfHua.inward.map((x) => `${x.star}向心${x.mutagen}`).join('、');
    if (inA !== inB) diffs.push({ area: `${pA.stem}${pA.branch}向心自化`, a: inA || '無', b: inB || '無' });
  }
  return { chartA, chartB, diffs };
}

// 三方四正：本宮、對宮（+6）、兩個三合宮（+4、+8）。iztro palace.index 與陣列位置一致（0＝寅宮起）。
export function sanFangSiZheng(index) {
  return { self: index, opposite: (index + 6) % 12, trineA: (index + 4) % 12, trineB: (index + 8) % 12 };
}

export function soulPalace(chart) { return chart.palaces.find((p) => p.isSoul); }
export function bodyPalace(chart) { return chart.palaces.find((p) => p.isBody); }
