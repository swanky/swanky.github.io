// ziwei-rules.js — 紫微斗數流派規則、十干四化表與經典輔助星公式（純資料與純函式，DOM-free）。
//
// 所有規則皆有公開經典或流派依據，絕不硬編碼或杜撰：
//   - 十干四化：甲乙丙丁己辛癸各主流一致；戊、庚、壬存在通行全集／全書古本／中州王亭之／府相／北派同相等分歧。
//   - 子年斗君（子斗）：《紫微斗數全書》安斗君訣「太歲宮中便起正，逆尋生月即留停；又從生月宮輪子，順到生時鎮斗星」。
//   - 流年虛歲：由生年太歲地支起 1 歲，順十二地支每年加 1。
//   - 正／副截空：甲己申酉、乙庚午未、丙辛辰巳、丁壬寅卯、戊癸子丑；陽干陽支為正截、陰支為副截，陰干反之。
//   - 正／副旬空：依生年干支所屬六甲旬取二空支；陽干陽支為正旬、陰支為副旬，陰干反之。
//   - 年支雜曜（劫煞、大耗、龍德）：《全書》／中州派／文墨常用完整雜曜規則（與 iztro 內部 zhongzhou 函式一致）。

export const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
// iztro palace.index：0=寅、1=卯…9=亥、10=子、11=丑
export const PALACE_BRANCHES = ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
export const MUTAGEN_KEYS = ['祿', '權', '科', '忌'];

// 十二地支傳統方位（對齊經典方盤外框方位標示）
export const BRANCH_DIRECTION = {
  子: '正北方', 丑: '北偏東', 寅: '東偏北', 卯: '正東方',
  辰: '東偏南', 巳: '南偏東', 午: '正南方', 未: '南偏西',
  申: '西偏南', 酉: '正西方', 戌: '西偏北', 亥: '北偏西',
};

// 十干四化：通行版（《紫微斗數全集》／多數三合與飛星軟體預設，與 iztro 預設完全一致）
export const STANDARD_MUTAGENS = {
  甲: ['廉貞', '破軍', '武曲', '太陽'],
  乙: ['天機', '天梁', '紫微', '太陰'],
  丙: ['天同', '天機', '文昌', '廉貞'],
  丁: ['太陰', '天同', '天機', '巨門'],
  戊: ['貪狼', '太陰', '右弼', '天機'],
  己: ['武曲', '貪狼', '天梁', '文曲'],
  庚: ['太陽', '武曲', '太陰', '天同'],
  辛: ['巨門', '太陽', '文曲', '文昌'],
  壬: ['天梁', '紫微', '左輔', '武曲'],
  癸: ['破軍', '巨門', '太陰', '貪狼'],
};

// 爭議天干（戊、庚、壬）的常見流派變體，供設定介面與研究對照使用
export const MUTAGEN_VARIANTS = {
  戊: [
    { id: 'wu-standard', label: '貪陰右機（通行／全集／飛星）', stars: ['貪狼', '太陰', '右弼', '天機'] },
    { id: 'wu-yang', label: '貪陰陽機（部分中州，不用輔弼）', stars: ['貪狼', '太陰', '太陽', '天機'] },
  ],
  庚: [
    { id: 'geng-standard', label: '陽武陰同（通行預設）', stars: ['太陽', '武曲', '太陰', '天同'] },
    { id: 'geng-zhongzhou', label: '陽武府同（中州派王亭之）', stars: ['太陽', '武曲', '天府', '天同'] },
    { id: 'geng-quanshu', label: '陽武同陰（《全書》古本）', stars: ['太陽', '武曲', '天同', '太陰'] },
    { id: 'geng-fuxiang', label: '陽武府相（文墨安星碼對照）', stars: ['太陽', '武曲', '天府', '天相'] },
    { id: 'geng-tongxiang', label: '陽武同相（部分北派）', stars: ['太陽', '武曲', '天同', '天相'] },
  ],
  壬: [
    { id: 'ren-standard', label: '梁紫左武（通行／飛星預設）', stars: ['天梁', '紫微', '左輔', '武曲'] },
    { id: 'ren-fu', label: '梁紫府武（中州派／《全書》古本）', stars: ['天梁', '紫微', '天府', '武曲'] },
  ],
};

// 預設流派方案（一鍵套用，仍可逐項微調）
export const SCHOOL_PRESETS = {
  standard: {
    id: 'standard',
    name: '通行三合（預設）',
    short: '全書通行排法・最常用',
    desc: '沿用本站經 3000 張隨機盤交叉驗證的通行排法：庚陽武陰同、壬梁紫左武、正月初一換年、晚子時換日、閏月 16 日算下月。',
    rules: {
      algorithm: 'default',
      mutagens: {},
      yearDivide: 'normal',
      horoscopeDivide: 'normal',
      dayDivide: 'forward',
      ageDivide: 'normal',
      fixLeap: 'split',
      friendsName: '僕役',
      voidMode: 'dual',
      extraAdjStars: true,
      suiqianSuiPo: true,
    },
  },
  wenmo: {
    id: 'wenmo',
    name: '文墨通用（交友・雙空・完整雜曜）',
    short: '對標文墨天機通用設定',
    desc: '宮名稱「交友」、補齊正副截空與正副旬空、年支劫煞／大耗／龍德、歲前稱「歲破」，庚干採主流「陽武陰同」。',
    rules: {
      algorithm: 'default',
      mutagens: {},
      yearDivide: 'normal',
      horoscopeDivide: 'normal',
      dayDivide: 'forward',
      ageDivide: 'normal',
      fixLeap: 'split',
      friendsName: '交友',
      voidMode: 'dual',
      extraAdjStars: true,
      suiqianSuiPo: true,
    },
  },
  wenmo_fuxiang: {
    id: 'wenmo_fuxiang',
    name: '文墨對照（庚陽武府相）',
    short: '對齊附圖安星碼 C5VUC',
    desc: '宮名稱「交友」、完整正副空亡與年支雜曜，庚干採「陽武府相（太陽、武曲、天府、天相）」，可逐項對照文墨基礎版安星碼 C5VUC。',
    rules: {
      algorithm: 'default',
      mutagens: { 庚: ['太陽', '武曲', '天府', '天相'] },
      yearDivide: 'normal',
      horoscopeDivide: 'normal',
      dayDivide: 'forward',
      ageDivide: 'normal',
      fixLeap: 'split',
      friendsName: '交友',
      voidMode: 'dual',
      extraAdjStars: true,
      suiqianSuiPo: true,
    },
  },
  zhongzhou: {
    id: 'zhongzhou',
    name: '中州派（王亭之）',
    short: '庚陽武府同・壬梁紫府武・年支命主',
    desc: '依中州派規則：命主由生年地支起、陰男陽女天傷天使對調、單星截空、歲前稱歲破；庚干陽武府同、壬干梁紫府武。',
    rules: {
      algorithm: 'zhongzhou',
      mutagens: {
        庚: ['太陽', '武曲', '天府', '天同'],
        壬: ['天梁', '紫微', '天府', '武曲'],
      },
      yearDivide: 'normal',
      horoscopeDivide: 'normal',
      dayDivide: 'forward',
      ageDivide: 'normal',
      fixLeap: 'split',
      friendsName: '交友',
      voidMode: 'iztro',
      extraAdjStars: true,
      suiqianSuiPo: true,
    },
  },
  quanshu: {
    id: 'quanshu',
    name: '《紫微斗數全書》古本',
    short: '庚陽武同陰・壬梁紫府武',
    desc: '依《紫微斗數全書》古本四化口訣：庚干天同化科、太陰化忌，壬干天府化科。',
    rules: {
      algorithm: 'default',
      mutagens: {
        庚: ['太陽', '武曲', '天同', '太陰'],
        壬: ['天梁', '紫微', '天府', '武曲'],
      },
      yearDivide: 'normal',
      horoscopeDivide: 'normal',
      dayDivide: 'forward',
      ageDivide: 'normal',
      fixLeap: 'split',
      friendsName: '僕役',
      voidMode: 'dual',
      extraAdjStars: true,
      suiqianSuiPo: true,
    },
  },
  feixing: {
    id: 'feixing',
    name: '北派飛星／欽天四化',
    short: '宮干飛化・離心向心自化・來因宮',
    desc: '著重來因宮、宮干四化飛星與離心／向心自化，採用飛星界通行的四化表（庚陽武陰同、壬梁紫左武、戊貪陰右機），可另行切換庚干陽武同相。',
    rules: {
      algorithm: 'default',
      mutagens: {},
      yearDivide: 'normal',
      horoscopeDivide: 'normal',
      dayDivide: 'forward',
      ageDivide: 'normal',
      fixLeap: 'split',
      friendsName: '交友',
      voidMode: 'dual',
      extraAdjStars: false,
      suiqianSuiPo: true,
    },
  },
};

export const DEFAULT_RULES = {
  preset: 'standard',
  algorithm: 'default',
  mutagens: {},
  yearDivide: 'normal',
  horoscopeDivide: 'normal',
  dayDivide: 'forward',
  ageDivide: 'normal',
  fixLeap: 'split',
  friendsName: '僕役',
  voidMode: 'dual',
  extraAdjStars: true,
  suiqianSuiPo: true,
  // 檢視層偏好（不影響安星位置，只影響標色與開關）
  selfHuaMode: 'both',      // 'both' | 'outward' | 'off'
  sihuaPalette: 'wenmo',    // 'wenmo' (綠紫藍紅) | 'swanky' (綠琥藍紅)
};

// 舊版相容規則：未傳 rules 呼叫 computeZiwei() 時使用，保持與既有 3000 張 golden 與所有測試 100% 一致
export const LEGACY_RULES = {
  ...DEFAULT_RULES,
  preset: 'standard',
  friendsName: '僕役',
  voidMode: 'iztro',
  extraAdjStars: false,
  suiqianSuiPo: false,
};

export function normalizeRules(input = null) {
  if (!input) return { ...DEFAULT_RULES, mutagens: {} };
  const preset = input.preset && SCHOOL_PRESETS[input.preset] ? SCHOOL_PRESETS[input.preset] : null;
  const base = preset ? { ...DEFAULT_RULES, ...preset.rules, preset: preset.id } : { ...DEFAULT_RULES };
  const merged = { ...base, ...input };
  const mut = { ...(preset ? preset.rules.mutagens : {}), ...(input.mutagens || {}) };
  // 濾掉無效的四化覆寫，只保留合法 4 星陣列
  const cleanMut = {};
  for (const st of STEMS) {
    if (Array.isArray(mut[st]) && mut[st].length === 4 && mut[st].every(Boolean)) {
      const def = STANDARD_MUTAGENS[st];
      if (mut[st].some((x, i) => x !== def[i])) cleanMut[st] = [...mut[st]];
    }
  }
  merged.mutagens = cleanMut;
  if (!['default', 'zhongzhou'].includes(merged.algorithm)) merged.algorithm = 'default';
  if (!['normal', 'exact'].includes(merged.yearDivide)) merged.yearDivide = 'normal';
  if (!['normal', 'exact'].includes(merged.horoscopeDivide)) merged.horoscopeDivide = 'normal';
  if (!['forward', 'current'].includes(merged.dayDivide)) merged.dayDivide = 'forward';
  if (!['normal', 'birthday'].includes(merged.ageDivide)) merged.ageDivide = 'normal';
  if (!['split', 'current'].includes(merged.fixLeap)) merged.fixLeap = 'split';
  if (!['僕役', '交友'].includes(merged.friendsName)) merged.friendsName = '僕役';
  if (!['dual', 'iztro'].includes(merged.voidMode)) merged.voidMode = 'dual';
  merged.extraAdjStars = Boolean(merged.extraAdjStars);
  merged.suiqianSuiPo = Boolean(merged.suiqianSuiPo);
  if (!['both', 'outward', 'off'].includes(merged.selfHuaMode)) merged.selfHuaMode = 'both';
  if (!['wenmo', 'swanky'].includes(merged.sihuaPalette)) merged.sihuaPalette = 'wenmo';
  return merged;
}

// 取得完整十干四化表（永遠回傳完整 10 干，避免 iztro.astro.config 殘留舊覆寫）
export function fullMutagenTable(rules) {
  const r = normalizeRules(rules);
  const out = {};
  for (const st of STEMS) out[st] = [...(r.mutagens[st] || STANDARD_MUTAGENS[st])];
  return out;
}

// 四化配色表（文墨標準：綠祿、紫權、藍科、紅忌；品牌暖金：翠祿、琥權、湛科、朱忌）
export const SIHUA_PALETTES = {
  wenmo: { 祿: '#1e8e5a', 權: '#8b3fb8', 科: '#2569c4', 忌: '#d4332a' },
  swanky: { 祿: '#2e8b57', 權: '#c0631d', 科: '#2f6fb5', 忌: '#c0392b' },
};

// ---- 規則碼編解碼（方便研究者分享或快速切換同一套排盤規則）----
const GENG_CODES = ['S', 'Z', 'Q', 'F', 'T'];
const GENG_LIST = MUTAGEN_VARIANTS.庚.map((v) => v.stars.join(','));
const REN_LIST = MUTAGEN_VARIANTS.壬.map((v) => v.stars.join(','));
const WU_LIST = MUTAGEN_VARIANTS.戊.map((v) => v.stars.join(','));

export function encodeRuleCode(rules) {
  const r = normalizeRules(rules);
  const mt = fullMutagenTable(r);
  const gIdx = Math.max(0, GENG_LIST.indexOf(mt.庚.join(',')));
  const rIdx = Math.max(0, REN_LIST.indexOf(mt.壬.join(',')));
  const wIdx = Math.max(0, WU_LIST.indexOf(mt.戊.join(',')));
  const flags = (r.algorithm === 'zhongzhou' ? 1 : 0)
    | (r.yearDivide === 'exact' ? 2 : 0)
    | (r.dayDivide === 'current' ? 4 : 0)
    | (r.fixLeap === 'current' ? 8 : 0)
    | (r.ageDivide === 'birthday' ? 16 : 0)
    | (r.friendsName === '交友' ? 32 : 0);
  const flags2 = (r.voidMode === 'dual' ? 1 : 0)
    | (r.extraAdjStars ? 2 : 0)
    | (r.suiqianSuiPo ? 4 : 0)
    | (r.horoscopeDivide === 'exact' ? 8 : 0);
  const toChar = (n) => '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ'[n % 34];
  const fHi = Math.floor(flags / 34);
  const fLo = flags % 34;
  return `SW-${GENG_CODES[gIdx]}${rIdx}${wIdx}${toChar(fHi)}${toChar(fLo)}${toChar(flags2)}`;
}

export function decodeRuleCode(code) {
  const s = String(code || '').trim().toUpperCase();
  const m = s.match(/^SW-([SZQFT])([01])([01])([0-9A-Z])([0-9A-Z])([0-9A-Z])$/);
  if (!m) return null;
  const ABC = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const fromChar = (c) => ABC.indexOf(c);
  const gIdx = GENG_CODES.indexOf(m[1]);
  const rIdx = Number(m[2]);
  const wIdx = Number(m[3]);
  const fHi = fromChar(m[4]);
  const fLo = fromChar(m[5]);
  const flags2 = fromChar(m[6]);
  if (fHi < 0 || fLo < 0 || flags2 < 0) return null;
  const flags = fHi * 34 + fLo;
  const mutagens = {};
  if (gIdx > 0) mutagens.庚 = [...MUTAGEN_VARIANTS.庚[gIdx].stars];
  if (rIdx > 0) mutagens.壬 = [...MUTAGEN_VARIANTS.壬[rIdx].stars];
  if (wIdx > 0) mutagens.戊 = [...MUTAGEN_VARIANTS.戊[wIdx].stars];
  return normalizeRules({
    preset: 'custom',
    algorithm: (flags & 1) ? 'zhongzhou' : 'default',
    yearDivide: (flags & 2) ? 'exact' : 'normal',
    dayDivide: (flags & 4) ? 'current' : 'forward',
    fixLeap: (flags & 8) ? 'current' : 'split',
    ageDivide: (flags & 16) ? 'birthday' : 'normal',
    friendsName: (flags & 32) ? '交友' : '僕役',
    voidMode: (flags2 & 1) ? 'dual' : 'iztro',
    extraAdjStars: Boolean(flags2 & 2),
    suiqianSuiPo: Boolean(flags2 & 4),
    horoscopeDivide: (flags2 & 8) ? 'exact' : 'normal',
    mutagens,
  });
}

// ---- 經典純公式（均以子=0…亥=11 計，必要時轉回 iztro 宮位序 寅=0…丑=11）----

export function branchToPalaceIndex(branchOrIdx) {
  const b = typeof branchOrIdx === 'number' ? ((branchOrIdx % 12) + 12) % 12 : BRANCHES.indexOf(branchOrIdx);
  if (b < 0) return -1;
  return (b - 2 + 12) % 12; // 寅(2)→0, 卯(3)→1, ..., 子(0)→10, 丑(1)→11
}

export function palaceIndexToBranchIndex(palaceIndex) {
  return (palaceIndex + 2) % 12;
}

// 子年斗君（子斗）：子(0)宮起正月，逆數至農曆生月，再從該宮起子時順數至生時。
// 閏月處理與安命身宮一致：fixLeap='split' 且為閏月 16 日以後時，月數加 1。
export function douJunBranch(baseBranchIdx, lunarMonth, hourBranchIdx) {
  const idx = ((baseBranchIdx - (lunarMonth - 1) + hourBranchIdx) % 12 + 12) % 12;
  return BRANCHES[idx];
}

export function ziDouBranch(lunarMonth, hourBranchIdx) {
  return douJunBranch(0, lunarMonth, hourBranchIdx);
}

// 流年虛歲序列：生年地支為 1 歲，順十二地支每宮 +1，每隔 12 年輪回一次。
export function yearlyAgesForBranch(branchIdx, birthYearBranchIdx, count = 5) {
  const first = ((branchIdx - birthYearBranchIdx + 12) % 12) + 1;
  return Array.from({ length: count }, (_, i) => first + i * 12);
}

// 正／副截空與正／副旬空（全書通行規則）
// 截空：甲己申酉(8,9)、乙庚午未(6,7)、丙辛辰巳(4,5)、丁壬寅卯(2,3)、戊癸子丑(0,1)。
// 陽干（甲丙戊庚壬）陽支為正截（截空）、陰支為副截；陰干反之。
const JIEKONG_PAIR = [
  [8, 9], [6, 7], [4, 5], [2, 3], [0, 1],
  [8, 9], [6, 7], [4, 5], [2, 3], [0, 1],
];

export function dualVoidStars(yearStemIdx, yearBranchIdx) {
  const isYangYear = yearStemIdx % 2 === 0;
  const [jkYang, jkYin] = JIEKONG_PAIR[yearStemIdx];
  const jiekongMain = isYangYear ? jkYang : jkYin;
  const jiekongSub = isYangYear ? jkYin : jkYang;

  // 六甲旬空：該旬甲字所在支＝(yearBranch - yearStem) mod 12，前兩支為空亡（恒為一陽一陰）
  const jiaBranch = ((yearBranchIdx - yearStemIdx) % 12 + 12) % 12;
  const xkYang = (jiaBranch + 10) % 12; // 戌(10)、申(8)、午(6)、辰(4)、寅(2)、子(0) — 恆為偶數陽支
  const xkYin = (jiaBranch + 11) % 12;  // 亥(11)、酉(9)、未(7)、巳(5)、卯(3)、丑(1) — 恆為奇數陰支
  const xunkongMain = isYangYear ? xkYang : xkYin;
  const xunkongSub = isYangYear ? xkYin : xkYang;

  return {
    jiekongMain: branchToPalaceIndex(jiekongMain),
    jiekongSub: branchToPalaceIndex(jiekongSub),
    xunkongMain: branchToPalaceIndex(xunkongMain),
    xunkongSub: branchToPalaceIndex(xunkongSub),
  };
}

// 經典年支雜曜：劫煞、大耗、龍德（與 iztro 內部 zhongzhou 分支實作一致）
// 劫煞：申子辰→巳(5)、寅午戌→亥(11)、巳酉丑→寅(2)、亥卯未→申(8)
const JIESHA_BY_BRANCH = [5, 2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8];
// 大耗（年支雜曜）：子未(7)、丑午(6)、寅酉(9)、卯申(8)、辰亥(11)、巳戌(10)、午丑(1)、未子(0)、申卯(3)、酉寅(2)、戌巳(5)、亥辰(4)
const DAHAO_BY_BRANCH = [7, 6, 9, 8, 11, 10, 1, 0, 3, 2, 5, 4];

export function extraYearlyAdjStars(yearBranchIdx) {
  const b = ((yearBranchIdx % 12) + 12) % 12;
  return {
    jiesha: branchToPalaceIndex(JIESHA_BY_BRANCH[b]),
    dahao: branchToPalaceIndex(DAHAO_BY_BRANCH[b]),
    longde: branchToPalaceIndex((b + 7) % 12),
  };
}

// 規則摘要（中文，顯示在介面與匯出文件中）
export function describeRules(rules) {
  const r = normalizeRules(rules);
  const mt = fullMutagenTable(r);
  const gengStr = mt.庚.map((s) => s.replace(/^天/, '').replace(/^太/, '')).join('');
  const parts = [];
  const pName = SCHOOL_PRESETS[r.preset] ? SCHOOL_PRESETS[r.preset].name : '自訂流派';
  parts.push(pName);
  parts.push(`庚干${mt.庚.map((s) => (s === '太陽' ? '陽' : s === '太陰' ? '陰' : s === '武曲' ? '武' : s === '天同' ? '同' : s === '天府' ? '府' : s === '天相' ? '相' : s)).join('')}`);
  parts.push(r.yearDivide === 'exact' ? '立春分年' : '正月初一分年');
  parts.push(r.dayDivide === 'current' ? '晚子時歸當日' : '晚子時算隔日');
  parts.push(r.fixLeap === 'current' ? '閏月作本月' : '閏月16日算下月');
  if (r.algorithm === 'zhongzhou') parts.push('中州安星');
  void gengStr;
  return parts.join('・');
}
