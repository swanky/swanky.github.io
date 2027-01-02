// compare-core.js — 四套地圖對照（人類圖／西洋占星／八字／紫微斗數）。純函式，瀏覽器與 Node 共用。
//
// 設計原則：
// 1. 嚴格區分「計算事實（由公開星曆與曆法演算法可重算驗證）」與「規則對照／傾向詮釋（供自我觀察與討論的假設）」。
// 2. 支援自訂時間規則（歷史時區／夏令時回撥／真太陽時／晚子時換日／手動 UTC 偏移）與四種變體即時差異比較。
// 3. 支援輸入具體人生問題：由四套命盤分別解讀，呈現共識、矛盾、依據、綜合觀察、7 天驗證點與責任邊界。
// 4. 所有既有匯出（computeAll、compareDimensions、verdictOf、keyFacts、compareBriefData、workTopic、palaceStars、DIMENSIONS、SYSTEMS）
//    維持 100% 向下相容。
import { computeChart as computeHd } from '../human-design/hd-engine.js';
import { hdBriefData } from '../human-design/hd-brief.js';
import { TYPES, PROFILES, AUTHORITIES } from '../human-design/hd-data-texts.js';
import { computeChart as computeAstroUtc, POINT_ZH } from '../astrology/astro-chart.js';
import { SIGN_TEXTS } from '../astrology/astro-text-signs.js';
import { astroBriefData } from '../astrology/astro-brief.js';
import { computePillars } from '../bazi/bazi-pillars.js';
import { analyzeChart } from '../bazi/bazi-shishen.js';
import { baziBriefData } from '../bazi/bazi-brief.js';
import { TEN_GOD, DAY_MASTER } from '../bazi/bazi-data-texts.js';
import { computeZiwei, soulPalace } from '../ziwei/ziwei-engine.js';
import { SCHOOL_PRESETS } from '../ziwei/ziwei-rules.js';
import { ziweiBriefData } from '../ziwei/ziwei-brief.js';
import { MAJOR_TEXT, MUTAGEN_TEXT, PALACE_TEXT } from '../ziwei/ziwei-texts.js';
import { todayStr } from '../core/core-ai-brief.js';
import {
  DEFAULT_TIME_RULES, normalizeTimeRules, inspectBirthTime, compareRuleVariants,
} from '../core/core-time-rules.js';

const PERSONAL = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
const MUTABLE_CARDINAL = new Set([0, 2, 3, 5, 6, 8, 9, 11]); // 開創＋變動星座
const FIXED_SIGNS = new Set([1, 4, 7, 10]);                  // 固定星座（金牛／獅子／天蠍／水瓶）

export const DEFAULT_COMPARE_RULES = {
  ...DEFAULT_TIME_RULES,
  houseSystem: 'whole',   // 'whole'（整宮制）| 'placidus'（普拉西度）
  ziweiPreset: 'standard', // SCHOOL_PRESETS 鍵值
};

export function normalizeCompareRules(raw = {}) {
  const tr = normalizeTimeRules(raw);
  const hs = raw && raw.houseSystem === 'placidus' ? 'placidus' : 'whole';
  const zp = raw && raw.ziweiPreset && SCHOOL_PRESETS[raw.ziweiPreset] ? raw.ziweiPreset : 'standard';
  return { ...tr, houseSystem: hs, ziweiPreset: zp };
}

// birth: { y, mo, d, h, mi, gender:'male'|'female', city:{ zh, tz, lat, lon }, name, refDate?, rules? }
export function computeAll(birth) {
  const { y, mo, d, h, mi, gender, city } = birth;
  const rules = normalizeCompareRules(birth.rules || {});
  const timeAudit = inspectBirthTime({ y, mo, d, h, mi, city }, rules);

  // 1. 人類圖：吃 UTC（若有手動偏移則走手動偏移路徑）
  const hdTz = rules.manualOffsetMin != null ? { offsetMinutes: rules.manualOffsetMin } : city.tz;
  const hd = computeHd({ year: y, month: mo, day: d, hour: h, minute: mi, tz: hdTz });

  // 2. 西洋占星：吃同一個精確 UTC 時刻與經緯度
  const astro = computeAstroUtc({
    utcMs: timeAudit.utcMs,
    lat: city.lat,
    lon: city.lon,
    houseSystem: rules.houseSystem,
    withTime: true,
  });

  // 3. 八字：年月柱依天文太陽黃經（utcMs）、日時柱依規則決定是否回撥夏令時／真太陽時／晚子時換日
  const wb = timeAudit.wallBaseClock;
  const effOffset = rules.dstPolicy === 'standard' && timeAudit.dstDeltaMin
    ? timeAudit.offsetMin - timeAudit.dstDeltaMin
    : timeAudit.offsetMin;
  const baziChart = computePillars({
    y: wb.y, mo: wb.mo, d: wb.d, h: wb.h, mi: wb.mi,
    utcMs: timeAudit.utcMs,
    gender,
    withTime: true,
    dayBoundary: rules.dayBoundary,
    trueSolarTime: rules.trueSolar,
    lon: city.lon,
    tzOffsetMin: effOffset,
  });
  const baziAnalysis = analyzeChart(baziChart.pillars);

  // 4. 紫微斗數：依 easternClock（已含夏令時回撥／真太陽時）＋ 所選流派與晚子時分界
  const ec = timeAudit.easternClock;
  const useCustomZiweiRules = birth.rules != null;
  const ziweiRules = useCustomZiweiRules
    ? {
      ...SCHOOL_PRESETS[rules.ziweiPreset].rules,
      preset: rules.ziweiPreset,
      dayDivide: rules.dayBoundary === 'late-zi' ? 'current' : 'forward',
    }
    : undefined;
  const ziwei = computeZiwei({
    year: ec.y, month: ec.mo, day: ec.d, hour: ec.h, minute: ec.mi,
    gender,
    refDate: birth.refDate,
    ...(ziweiRules ? { rules: ziweiRules } : {}),
  });

  return { birth, rules, timeAudit, hd, astro, bazi: { chart: baziChart, analysis: baziAnalysis }, ziwei };
}

// 某宮主星（空宮借對宮），回傳 { stars:[名], borrowed:boolean, palace }
export function palaceStars(chart, palace) {
  if (!palace) return { stars: [], borrowed: false, palace };
  if (palace.major.length) return { stars: palace.major.map((s) => s.name), borrowed: false, palace };
  const opp = chart.palaces.find((p) => p.index === (palace.index + 6) % 12);
  return { stars: opp ? opp.major.map((s) => s.name) : [], borrowed: true, palace };
}
export function ziweiSoulStars(chart) { return palaceStars(chart, soulPalace(chart)); }
const palaceBy = (chart, ...names) => chart.palaces.find((p) => names.includes(p.canonicalName || p.name) || names.includes(p.name));
const officerPalace = (chart) => palaceBy(chart, '官祿');

function countBy(astro, fn) {
  return PERSONAL.reduce((n, id) => n + (astro.points[id] && fn(astro.points[id]) ? 1 : 0), 0);
}

// ---- 四大可核對跨體系面向（index 0 保留原「行動起點」精確公式）----
export const DIMENSIONS = [
  {
    id: 'initiative',
    title: '行動起點',
    poles: { a: '主動開創', b: '先觀察、等時機' },
    hint: '你比較習慣自己先出手，還是先看清楚、等對的時機再動？',
    read: {
      hd(r) {
        const t = r.hd.type;
        // 只有顯示者的策略是主動發起；顯示生產者策略仍是先等回應（回應後動作快），歸觀察
        const pole = t === 'manifestor' ? 'a' : 'b';
        const extra = t === 'mg' ? '（先等回應，回應後動作快）' : '';
        return { pole, value: TYPES[t].nameZh, basis: `類型是${TYPES[t].nameZh}，策略「${TYPES[t].strategy}」${extra}` };
      },
      astro(r) {
        const n = countBy(r.astro, (p) => p.element === '火' || p.element === '風');
        const pole = n >= 5 ? 'a' : n <= 2 ? 'b' : null;
        return { pole, value: `火風 ${n}／7`, basis: `太陽到土星 7 顆行星裡，落在火象與風象（傳統上的陽性星座，偏外放）共 ${n} 顆（5 顆以上偏主動、2 顆以下偏觀察，3～4 顆不歸類）` };
      },
      bazi(r) {
        const t = r.bazi.analysis.strength.tendency;
        const pole = t === '偏強' ? 'a' : t === '偏弱' ? 'b' : null;
        return { pole, value: `日主${t}`, basis: `日主${r.bazi.analysis.dayGanName}（${r.bazi.analysis.dayWuxing}）強弱傾向「${t}」（偏強較習慣靠自己扛、照自己的步調；偏弱較擅長借力與配合；中和不歸類。強弱是粗估）` };
      },
      ziwei(r) {
        const { stars, borrowed } = ziweiSoulStars(r.ziwei);
        const sha = stars.filter((s) => ['七殺', '破軍', '貪狼'].includes(s));
        const ji = stars.filter((s) => ['天機', '太陰', '天同', '天梁'].includes(s));
        const pole = sha.length && !ji.length ? 'a' : ji.length && !sha.length ? 'b' : null;
        const label = stars.join('、') || '無主星';
        return { pole, value: `命宮${borrowed ? '借' : ''}${label}`, basis: `命宮${borrowed ? '空宮、借對宮' : ''}主星是${label}（傳統上「殺破狼」主開創變動，「機月同梁」主穩定與服務，其餘不歸類）` };
      },
    },
  },
  {
    id: 'rhythm',
    title: '運作節奏',
    poles: { a: '多軌迭代、求變快跑', b: '深耕累積、穩步推進' },
    hint: '遇到專案或人生新階段，你比較適合快速試錯調整，還是固定節奏深耕？',
    read: {
      hd(r) {
        const t = r.hd.type;
        const prof = String(r.hd.profile || '');
        const has3 = prof.includes('3');
        const pole = (t === 'mg' || t === 'manifestor' || has3) ? 'a' : (t === 'generator' ? 'b' : null);
        return {
          pole,
          value: `${TYPES[t].nameZh}・${prof}`,
          basis: `人類圖類型為${TYPES[t].nameZh}、人生角色 ${prof}（顯示生產者／顯示者與含 3 爻偏試錯迭代；純生產者無 3 爻偏穩定累積；其餘不強制歸類）`,
        };
      },
      astro(r) {
        const fixed = countBy(r.astro, (p) => FIXED_SIGNS.has(p.sign));
        const dynamic = countBy(r.astro, (p) => MUTABLE_CARDINAL.has(p.sign));
        const pole = fixed >= 4 ? 'b' : dynamic >= 6 ? 'a' : null;
        return {
          pole,
          value: `固定 ${fixed}／動變 ${dynamic}`,
          basis: `7 顆個人至社會行星中，固定星座（金牛／獅子／天蠍／水瓶）佔 ${fixed} 顆、開創與變動星座佔 ${dynamic} 顆（固定 ≥ 4 偏穩步累積；開創變動 ≥ 6 偏迭代求變）`,
        };
      },
      bazi(r) {
        const c = r.bazi.analysis.tenGodCount;
        const agile = (c['食神'] || 0) + (c['傷官'] || 0) + (c['七殺'] || 0) + (c['偏財'] || 0);
        const steady = (c['正官'] || 0) + (c['正印'] || 0) + (c['正財'] || 0);
        const pole = agile - steady >= 2 ? 'a' : steady - agile >= 2 ? 'b' : null;
        return {
          pole,
          value: `動變十神 ${agile} vs 穩健十神 ${steady}`,
          basis: `四柱中傷食／七殺／偏財合計 ${agile}、正官／正印／正財合計 ${steady}（兩組相差 2 個以上才歸類，其餘視為兼顧）`,
        };
      },
      ziwei(r) {
        const { stars, borrowed } = ziweiSoulStars(r.ziwei);
        const fast = stars.filter((s) => ['七殺', '破軍', '貪狼', '天機', '廉貞'].includes(s));
        const steady = stars.filter((s) => ['天府', '天相', '紫微', '武曲', '天梁', '太陰'].includes(s));
        const pole = fast.length && !steady.length ? 'a' : steady.length && !fast.length ? 'b' : null;
        const label = stars.join('、') || '無主星';
        return {
          pole,
          value: `命宮${borrowed ? '借' : ''}${label}`,
          basis: `命宮${borrowed ? '借對宮' : ''}坐${label}（殺破狼／天機／廉貞傾向變化與迭代；紫府武相梁陰傾向架構與累積；雙星各佔一邊則不單獨歸類）`,
        };
      },
    },
  },
  {
    id: 'collaboration',
    title: '合作與關係風格',
    poles: { a: '獨立自主、清晰邊界', b: '重視連結、協作共鳴' },
    hint: '在團隊與關係裡，你更需要自主決定權，還是透過深度連結與他人互補？',
    read: {
      hd(r) {
        const prof = String(r.hd.profile || '');
        const has4or2 = prof.includes('4') || r.hd.type === 'projector';
        const isSolo = r.hd.type === 'manifestor' || prof.includes('1/3') || prof.includes('2/5');
        const pole = has4or2 && !isSolo ? 'b' : isSolo && !prof.includes('4') ? 'a' : null;
        return {
          pole,
          value: `${TYPES[r.hd.type].nameZh}・${prof}`,
          basis: `人生角色 ${prof} 與${TYPES[r.hd.type].nameZh}運作方式（4 爻與投射者偏人脈與邀請協作；顯示者或 1/3、2/5 無 4 爻偏獨立自主空間）`,
        };
      },
      astro(r) {
        const rel = countBy(r.astro, (p) => p.house === 7 || p.house === 11 || p.element === '風' || p.element === '水');
        const solo = countBy(r.astro, (p) => p.house === 1 || p.house === 10 || p.element === '火');
        const pole = rel >= 5 ? 'b' : (solo >= 4 && rel <= 3) ? 'a' : null;
        return {
          pole,
          value: `連結指標 ${rel}／獨立指標 ${solo}`,
          basis: `7 顆行星中落入 7／11 宮或風水星座共 ${rel} 顆、落入 1／10 宮或火象共 ${solo} 顆`,
        };
      },
      bazi(r) {
        const c = r.bazi.analysis.tenGodCount;
        const selfStars = (c['比肩'] || 0) + (c['劫財'] || 0);
        const relStars = (c['正財'] || 0) + (c['正官'] || 0) + (c['正印'] || 0);
        const pole = selfStars >= 3 ? 'a' : (relStars >= 3 && selfStars <= 1) ? 'b' : null;
        return {
          pole,
          value: `比劫 ${selfStars}／財官印 ${relStars}`,
          basis: `四柱中比肩劫財共 ${selfStars} 個（偏自我主見與獨立主張）、正財正官正印共 ${relStars} 個（偏制度與協作配合）`,
        };
      },
      ziwei(r) {
        const { stars, borrowed } = ziweiSoulStars(r.ziwei);
        const team = stars.filter((s) => ['天相', '天同', '太陰', '天梁', '太陽', '貪狼'].includes(s));
        const solo = stars.filter((s) => ['武曲', '七殺', '破軍', '紫微', '巨門'].includes(s));
        const pole = team.length && !solo.length ? 'b' : solo.length && !team.length ? 'a' : null;
        const label = stars.join('、') || '無主星';
        return {
          pole,
          value: `命宮${borrowed ? '借' : ''}${label}`,
          basis: `命宮${borrowed ? '借對宮' : ''}主星${label}（武殺破紫巨偏自主定奪；相陰同梁日貪偏人際協調與服務互動）`,
        };
      },
    },
  },
  {
    id: 'decision',
    title: '決策依據傾向',
    poles: { a: '感受直覺、體驗校準', b: '結構邏輯、條件驗證' },
    hint: '面臨兩難抉擇時，你較容易靠身體與感受校準，還是先把條件與邏輯列清楚？',
    read: {
      hd(r) {
        const auth = r.hd.authority;
        const authName = AUTHORITIES[auth] ? AUTHORITIES[auth].nameZh : auth;
        const bodyFeel = ['emotional', 'sacral', 'splenic'].includes(auth);
        const pole = bodyFeel ? 'a' : ['mental', 'selfProjected', 'lunar'].includes(auth) ? 'b' : null;
        return {
          pole,
          value: authName,
          basis: `內在權威為「${authName}」（情緒／薦骨／直覺偏身體與感受訊號；環境／自我投射／月亮權威偏對話與長期比對）`,
        };
      },
      astro(r) {
        const feel = countBy(r.astro, (p) => p.element === '水' || p.element === '火');
        const logic = countBy(r.astro, (p) => p.element === '土' || p.element === '風');
        const pole = feel >= 5 ? 'a' : logic >= 5 ? 'b' : null;
        return {
          pole,
          value: `水火 ${feel} vs 土風 ${logic}`,
          basis: `7 顆行星中水象與火象（感受與熱情驅動）共 ${feel} 顆、土象與風象（實務與概念分析）共 ${logic} 顆`,
        };
      },
      bazi(r) {
        const c = r.bazi.analysis.tenGodCount;
        const intuitive = (c['偏印'] || 0) + (c['傷官'] || 0) + (c['食神'] || 0);
        const structured = (c['正官'] || 0) + (c['正財'] || 0) + (c['正印'] || 0);
        const pole = intuitive - structured >= 2 ? 'a' : structured - intuitive >= 2 ? 'b' : null;
        return {
          pole,
          value: `梟傷食 ${intuitive} vs 正官財印 ${structured}`,
          basis: `四柱中偏印／食神／傷官合計 ${intuitive}（偏感受洞察與創意）、正官／正財／正印合計 ${structured}（偏規則、證據與穩健評估）`,
        };
      },
      ziwei(r) {
        const { stars, borrowed } = ziweiSoulStars(r.ziwei);
        const feel = stars.filter((s) => ['太陰', '天同', '貪狼', '廉貞', '破軍'].includes(s));
        const logic = stars.filter((s) => ['天機', '紫微', '天府', '武曲', '天相', '巨門', '天梁'].includes(s));
        const pole = feel.length && !logic.length ? 'a' : logic.length && !feel.length ? 'b' : null;
        const label = stars.join('、') || '無主星';
        return {
          pole,
          value: `命宮${borrowed ? '借' : ''}${label}`,
          basis: `命宮${borrowed ? '借對宮' : ''}主星${label}（機紫府武相巨梁偏系統分析與條件檢視；陰同貪廉破偏體驗與直覺驅動）`,
        };
      },
    },
  },
];

export const SYSTEMS = [
  { id: 'hd', name: '人類圖' },
  { id: 'astro', name: '星座' },
  { id: 'bazi', name: '八字' },
  { id: 'ziwei', name: '紫微' },
];

// 票數判定：有傾向的不到 2 套→線索不夠；全同向→一致；多數決→偏向（顯示票數）；票數相同→分歧。
export function verdictOf(rows, poles = { a: '傾向 A', b: '傾向 B' }) {
  const ps = rows.map((x) => x.pole).filter(Boolean);
  const a = ps.filter((p) => p === 'a').length;
  const b = ps.length - a;
  if (ps.length < 2) return { kind: 'weak', label: '線索不夠，先不下結論', a, b };
  if (!a || !b) { const pole = a ? 'a' : 'b'; return { kind: 'agree', label: `說法一致：${ps.length} 套都偏「${poles[pole]}」`, pole, a, b }; }
  if (a !== b) {
    const pole = a > b ? 'a' : 'b'; const other = pole === 'a' ? 'b' : 'a';
    return { kind: 'lean', label: `多數偏「${poles[pole]}」（${Math.max(a, b)} 套對 ${Math.min(a, b)} 套）`, pole, other, a, b };
  }
  return { kind: 'split', label: `說法分歧（${a} 套對 ${b} 套）`, a, b };
}

export function compareDimensions(r) {
  return DIMENSIONS.map((dim) => {
    const rows = SYSTEMS.map((s) => ({ system: s.id, name: s.name, ...dim.read[s.id](r) }));
    return { id: dim.id, title: dim.title, poles: dim.poles, hint: dim.hint, rows, verdict: verdictOf(rows, dim.poles) };
  });
}

const firstSentence = (t) => (t ? t.split('。')[0] + '。' : '');
const WORK_GODS = ['正官', '七殺', '食神', '傷官'];

// 同一主題，四套各自怎麼說（保留既定工作主題簽名，100% 向下相容）
export function workTopic(r) {
  const t = TYPES[r.hd.type];
  const mc = r.astro.points.mc;
  const tenth = PERSONAL.filter((id) => r.astro.points[id] && r.astro.points[id].house === 10);
  const cnt = r.bazi.analysis.tenGodCount;
  const gods = WORK_GODS.filter((g) => cnt[g] > 0).sort((x, y) => cnt[y] - cnt[x]);
  const off = palaceStars(r.ziwei, officerPalace(r.ziwei));
  const offLabel = off.stars.join('、') || '無主星';
  return {
    title: '工作',
    rows: [
      { system: 'hd', name: '人類圖', indicator: `${t.nameZh}・策略「${t.strategy}」`, text: firstSentence(t.desc) },
      { system: 'astro', name: '星座', indicator: mc ? `天頂${mc.signZh}${tenth.length ? `，第 10 宮有${tenth.map((id) => POINT_ZH[id]).join('、')}` : ''}` : '—',
        text: mc ? `天頂代表事業與社會角色的方向。${mc.signZh}的關鍵字是「${SIGN_TEXTS[mc.sign].keyword}」：${firstSentence(SIGN_TEXTS[mc.sign].trait)}` : '' },
      { system: 'bazi', name: '八字', indicator: gods.length ? gods.map((g) => `${g}×${cnt[g]}`).join('、') : '四柱沒有官殺食傷',
        text: gods.length ? `四柱裡最多的是${gods[0]}：${TEN_GOD[gods[0]]}` : '代表規範（正官、七殺）與表現（食神、傷官）的十神都沒出現，工作傾向請看完整八字的其他十神。' },
      { system: 'ziwei', name: '紫微', indicator: `官祿宮${off.borrowed ? '空宮、借對宮' : ''}：${offLabel}`,
        text: off.stars.slice(0, 2).map((n) => (MAJOR_TEXT[n] ? `${n}（${MAJOR_TEXT[n].key}）：${MAJOR_TEXT[n].text}` : n)).join(' ') },
    ],
  };
}

// ---- 六大人生問題領域定義與自動偵測 ----
export const QUESTION_DOMAINS = [
  {
    id: 'career',
    label: '職涯與轉折',
    sample: '目前工作做到瓶頸，收到跨領域的新機會但風險較高，該留下來深化還是轉跑道？',
    keywords: ['工作', '職涯', '轉職', '跳槽', '升遷', '離職', '創業', '事業', '公司', '主管', '跑道', '接案', '職位', 'career', 'job'],
  },
  {
    id: 'partnership',
    label: '合作與團隊夥伴',
    sample: '想和朋友一起合夥做新專案，該怎麼分工與設界線，才不會中途磨耗？',
    keywords: ['合作', '合夥', '團隊', '夥伴', '同事', '帶人', '管理', '客戶', '溝通', '分工', '委任', 'partner', 'team'],
  },
  {
    id: 'money',
    label: '財務與風險節奏',
    sample: '手上有筆儲蓄想規劃長期資產或買房，以我的個性最容易在哪裡冒太大險或過度保守？',
    keywords: ['錢', '財務', '投資', '理財', '買房', '置產', '房地產', '存款', '薪水', '收入', '創業資金', '風險', '虧損', 'money', 'invest'],
  },
  {
    id: 'relationship',
    label: '感情與親密關係',
    sample: '在這段關係裡常覺得彼此步調不一致，我是太急著主導，還是沒有把真實需求說清楚？',
    keywords: ['感情', '戀愛', '伴侶', '結婚', '婚姻', '分手', '另一半', '曖昧', '對象', '桃花', '家庭', '親子', 'love', 'marriage'],
  },
  {
    id: 'wellbeing',
    label: '身心節奏與防耗損',
    sample: '最近總覺得事情做不完、長期疲累，怎麼調整工作與休息節奏比較不會把自己耗空？',
    keywords: ['健康', '累', '疲勞', '耗損', '壓力', '焦慮', '睡眠', '作息', '情緒', '身心', '休息', '崩潰', 'burnout', 'health'],
  },
  {
    id: 'timing',
    label: '重大時機與未來節奏',
    sample: '接下來這兩三年，我比較適合主動衝刺大變動，還是先守住底盤、累積籌碼？',
    keywords: ['時機', '明年', '今年', '流年', '大運', '大限', '未來', '三年', '哪一年', '時候', '運勢', '節奏', '轉折', 'timing'],
  },
];

export function detectQuestionCategory(question) {
  const q = String(question || '').trim().toLowerCase();
  if (!q) return { id: 'career', reason: '未指定主題，預設從最常查詢的「職涯與轉折」切入' };
  let best = null;
  let bestHits = [];
  for (const dom of QUESTION_DOMAINS) {
    const hits = dom.keywords.filter((kw) => q.includes(kw));
    if (hits.length > bestHits.length) { best = dom; bestHits = hits; }
  }
  if (best) return { id: best.id, reason: `依提問關鍵詞（${bestHits.slice(0, 3).join('、')}）自動對應` };
  return { id: 'career', reason: '通用人生決策情境，先以結構與行動主題切入' };
}

// 責任邊界偵測：高風險議題主動標示不取代專業
const RISK_RULES = [
  {
    id: 'medical',
    label: '醫療與健康邊界',
    pattern: /生病|癌症|腫瘤|開刀|手術|吃藥|停藥|診斷|病名|憂鬱症|焦慮症|憂鬱|看醫生|懷孕|流產|醫療/,
    text: '命盤與象徵工具無法診斷疾病、評估用藥或預測病程；任何身體或心理症狀請優先諮詢合格醫師或臨床心理師。',
  },
  {
    id: 'legal',
    label: '法律與訴訟邊界',
    pattern: /官司|訴訟|提告|合約|離婚協議|遺產|賠償|律師|犯罪|違法/,
    text: '涉及法律權益、合約條款或訴訟程序時，請諮詢執業律師並以證據與法條為準，工具僅供釐清個人溝通與情緒傾向。',
  },
  {
    id: 'financial',
    label: '投資與財務邊界',
    pattern: /買哪支|明牌|股票|幣圈|合約交易|槓桿|貸款|借錢|all in|翻倍|穩賺|買房|房地產|投資/,
    text: '命盤可用於觀察個人風險偏好與決策盲點，但無法預測市場價格或保證報酬；大額資產配置請依現金流、風險承受度與專業財務顧問評估。',
  },
  {
    id: 'crisis',
    label: '急迫情緒支援提醒',
    pattern: /不想活|輕生|自殺|傷害自己|活不下去/,
    text: '若你正處於強烈痛苦或有自傷念頭，請立刻聯繫身邊信任的人，或撥打台灣 1925 安心專線（24 小時免費）尋求即時協助。',
  },
];

export function detectResponsibilityBoundary(question) {
  const q = String(question || '');
  const alerts = RISK_RULES.filter((rule) => rule.pattern.test(q)).map(({ id, label, text }) => ({ id, label, text }));
  return {
    standard: '計算結果屬於可重算驗證的客觀天文與曆法數據；對人生問題的解讀屬於傾向觀察與對話假設，不構成命定判決，也不取代醫療、法律、財務或心理諮商專業。',
    alerts,
  };
}

// 依問題主題為四套系統各產生「指標（事實）＋貼合問題的解讀（詮釋）＋依據」
function readByDomain(r, domainId) {
  const hdType = TYPES[r.hd.type];
  const hdAuth = AUTHORITIES[r.hd.authority] || { nameZh: r.hd.authority, desc: '' };
  const hdProf = PROFILES[r.hd.profile] || { nameZh: r.hd.profile, desc: '' };
  const pts = r.astro.points;
  const bz = r.bazi.analysis;
  const P = r.ziwei.palaces;

  const ziweiPalaceRead = (palName, fallbackName = '命宮') => {
    const pal = palaceBy(r.ziwei, palName) || palaceBy(r.ziwei, fallbackName);
    const info = palaceStars(r.ziwei, pal);
    const names = info.stars.join('、') || '無主星';
    const desc = info.stars.slice(0, 2).map((n) => (MAJOR_TEXT[n] ? `${n}（${MAJOR_TEXT[n].key}）：${MAJOR_TEXT[n].text}` : n)).join(' ');
    const muts = pal ? [...pal.major, ...pal.minor].filter((s) => s.mutagen).map((s) => `${s.name}化${s.mutagen}`) : [];
    const mutText = muts.length ? ` 另逢生年${muts.join('、')}。` : '';
    return {
      indicator: `${pal ? pal.name : palName}（${pal ? pal.stem + pal.branch : ''}）${info.borrowed ? '空宮借對宮' : ''}：${names}${muts.length ? `・${muts.join('、')}` : ''}`,
      interpretation: (desc || PALACE_TEXT[palName] || '') + mutText,
      basis: `紫微${pal ? `${pal.stem}${pal.branch}${pal.name}` : palName}${info.borrowed ? '無主星借對宮主星' : '本宮主星'}與生年四化`,
    };
  };

  if (domainId === 'career') {
    const wt = workTopic(r);
    return wt.rows.map((row) => ({
      system: row.system,
      name: row.name,
      indicator: row.indicator,
      interpretation: row.text,
      basis: row.system === 'hd' ? `人類圖類型「${hdType.nameZh}」與內在權威「${hdAuth.nameZh}」`
        : row.system === 'astro' ? `星盤天頂（MC）與第 10 宮行星分布`
        : row.system === 'bazi' ? `八字日主 ${bz.dayGanName}${bz.dayWuxing}（${bz.strength.tendency}）與官殺食傷十神`
        : `紫微官祿宮主星結構`,
    }));
  }

  if (domainId === 'partnership') {
    const seventh = PERSONAL.filter((id) => pts[id] && pts[id].house === 7);
    const eleventh = PERSONAL.filter((id) => pts[id] && pts[id].house === 11);
    const venus = pts.venus;
    const c = bz.tenGodCount;
    const relGods = ['比肩', '劫財', '正官', '正財', '正印'].filter((g) => c[g] > 0).sort((a, b) => c[b] - c[a]);
    const zw = ziweiPalaceRead('僕役', '遷移');
    return [
      {
        system: 'hd', name: '人類圖',
        indicator: `${hdType.nameZh}・${hdProf.nameZh}`,
        interpretation: `${firstSentence(hdProf.desc)} 合作前先照「${hdType.strategy}」與「${hdAuth.nameZh}」對齊期待，比簽約後硬撐更省力。`,
        basis: `人類圖人生角色 ${r.hd.profile}、策略「${hdType.strategy}」`,
      },
      {
        system: 'astro', name: '星座',
        indicator: `金星${venus.signZh}${seventh.length ? `・7 宮有${seventh.map((i) => POINT_ZH[i]).join('、')}` : ''}${eleventh.length ? `・11 宮有${eleventh.map((i) => POINT_ZH[i]).join('、')}` : ''}`,
        interpretation: `金星落在${venus.signZh}（${SIGN_TEXTS[venus.sign].keyword}），代表你看重的合作默契與價值交換方式：${firstSentence(SIGN_TEXTS[venus.sign].trait)}`,
        basis: '西洋占星金星落座、第 7 宮（一對一夥伴）與第 11 宮（團隊社群）',
      },
      {
        system: 'bazi', name: '八字',
        indicator: `日主${bz.dayGanName}${bz.dayWuxing}（${bz.strength.tendency}）・${relGods.slice(0, 3).map((g) => `${g}×${c[g]}`).join('、') || '十神均衡'}`,
        interpretation: bz.strength.tendency === '偏強'
          ? `日主偏強較習慣主導與獨立決策；合夥時建議先明訂權責分工與停損條件，避免「我扛太多或對方插手」的摩擦。`
          : `日主${bz.strength.tendency}較擅長整合外部資源與互補協作；找夥伴時重點看對方的執行力與信用紀錄，而非只看理念合拍。`,
        basis: `八字日主強弱（同黨 ${bz.strength.support}%）與比劫／財官印分布`,
      },
      { system: 'ziwei', name: '紫微', ...zw },
    ];
  }

  if (domainId === 'money') {
    const second = PERSONAL.filter((id) => pts[id] && pts[id].house === 2);
    const jup = pts.jupiter; const sat = pts.saturn;
    const c = bz.tenGodCount;
    const zc = c['正財'] || 0; const pc = c['偏財'] || 0; const bj = (c['比肩'] || 0) + (c['劫財'] || 0);
    const zw = ziweiPalaceRead('財帛', '田宅');
    return [
      {
        system: 'hd', name: '人類圖',
        indicator: `權威「${hdAuth.nameZh}」・策略「${hdType.strategy}」`,
        interpretation: `${firstSentence(hdAuth.desc)} 面對大筆財務決定時，最怕在「非自己主題（${hdType.notSelf}）」情緒下匆忙出手，先給自己冷靜檢驗時間。`,
        basis: `人類圖內在權威「${hdAuth.nameZh}」與非自己警示「${hdType.notSelf}」`,
      },
      {
        system: 'astro', name: '星座',
        indicator: `木星${jup.signZh}・土星${sat.signZh}${second.length ? `・2 宮有${second.map((i) => POINT_ZH[i]).join('、')}` : ''}`,
        interpretation: `木星${jup.signZh}代表你的機會擴張直覺，土星${sat.signZh}則提醒務實底線與長期紀律（${SIGN_TEXTS[sat.sign].keyword}）：財務規劃建議先把安全底層鎖住，再談成長部位。`,
        basis: '西洋占星木星（擴張）、土星（風險控管）與第 2 宮（資源結構）',
      },
      {
        system: 'bazi', name: '八字',
        indicator: `正財×${zc}・偏財×${pc}・比劫×${bj}（日主${bz.strength.tendency}）`,
        interpretation: pc > zc
          ? '偏財比重高於正財，對機會與彈性收益敏感，也容易在熱度高時放大部位；建議先設固定停損線與現金預備金。'
          : zc > 0
            ? '正財結構較明顯，重視穩定現金流與可預期的累積；長期紀律配置通常比短線博弈更貼近你的優勢。'
            : '四柱表面財星不多，不代表沒財，而是更依賴專業技能（食傷）或組織位置（官印）換取回報，宜把本業現金流當主引擎。',
        basis: `八字正財／偏財／比劫比例與日主 ${bz.dayGanName}${bz.dayWuxing} 承載傾向`,
      },
      { system: 'ziwei', name: '紫微', ...zw },
    ];
  }

  if (domainId === 'relationship') {
    const moon = pts.moon; const venus = pts.venus;
    const zw = ziweiPalaceRead('夫妻', '福德');
    const c = bz.tenGodCount;
    const topGod = Object.entries(c).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])[0];
    return [
      {
        system: 'hd', name: '人類圖',
        indicator: `${hdType.nameZh}・${hdAuth.nameZh}`,
        interpretation: `在親密關係中，你的順流訊號是「${hdType.signature}」、卡關警訊是「${hdType.notSelf}」。${firstSentence(hdAuth.desc)}`,
        basis: `人類圖策略「${hdType.strategy}」、簽名「${hdType.signature}」與權威「${hdAuth.nameZh}」`,
      },
      {
        system: 'astro', name: '星座',
        indicator: `月亮${moon.signZh}・金星${venus.signZh}`,
        interpretation: `月亮${moon.signZh}看安全感需求（${SIGN_TEXTS[moon.sign].keyword}），金星${venus.signZh}看吸引與付出方式（${SIGN_TEXTS[venus.sign].keyword}）；關係卡住時，常是這兩者的需要沒有說清楚。`,
        basis: '西洋占星月亮（情感安全感）與金星（關係互動偏好）',
      },
      {
        system: 'bazi', name: '八字',
        indicator: `日主${bz.dayGanName}${bz.dayWuxing}・最顯十神「${topGod ? topGod[0] : '中和'}」`,
        interpretation: `${firstSentence(DAY_MASTER[bz.dayGanName] || '')} 相處上可觀察自己是否過度承擔或過度迎合，把「互相尊重界線」講在日常裡。`,
        basis: `八字日主 ${bz.dayGanName}${bz.dayWuxing} 本質與四柱十神結構`,
      },
      { system: 'ziwei', name: '紫微', ...zw },
    ];
  }

  if (domainId === 'wellbeing') {
    const moon = pts.moon; const mars = pts.mars;
    const topWx = Object.keys(bz.wuxing.percent).sort((a, b) => bz.wuxing.percent[b] - bz.wuxing.percent[a]);
    const zw = ziweiPalaceRead('疾厄', '福德');
    return [
      {
        system: 'hd', name: '人類圖',
        indicator: `${hdType.nameZh}・逆流警訊「${hdType.notSelf}」`,
        interpretation: r.hd.type === 'projector' || r.hd.type === 'reflector'
          ? `你的能量設計不適合長時間硬撐超時，出現「${hdType.notSelf}」時往往不是不夠努力，而是透支過頭；先留白與恢復睡眠節律最關鍵。`
          : `你的能量需要用在真正有感的事上；感到「${hdType.notSelf}」且越忙越累時，先盤點哪些事是勉強答應的，減法比硬撐有效。`,
        basis: `人類圖類型能量設計（${hdType.nameZh}）與非自己警訊`,
      },
      {
        system: 'astro', name: '星座',
        indicator: `月亮${moon.signZh}・火星${mars.signZh}`,
        interpretation: `月亮${moon.signZh}對應你的情緒充電方式，火星${mars.signZh}對應壓力下的行動消耗模式；長期緊繃時，把恢復作息當成固定行程排進週曆。`,
        basis: '西洋占星月亮（恢復節奏）與火星（耗能模式）',
      },
      {
        system: 'bazi', name: '八字',
        indicator: `五行最旺「${topWx[0]} ${Math.round(bz.wuxing.percent[topWx[0]])}%」・最弱「${topWx[topWx.length - 1]} ${Math.round(bz.wuxing.percent[topWx[topWx.length - 1]])}%」`,
        interpretation: `五行分布代表能量集中處，不是病名診斷。比例偏集中時代表慣性用力方向明顯，生活中刻意安排不同節奏的運動與休息能幫助平衡壓力。`,
        basis: `八字五行加權分布（不含任何醫療診斷推論）`,
      },
      { system: 'ziwei', name: '紫微', ...zw },
    ];
  }

  // timing：重大時機與未來三年
  const curYear = new Date().getFullYear();
  const h = r.ziwei.horoscope;
  const bzLuck = r.bazi.chart.luck;
  const bYear = r.birth.y;
  const ageNow = curYear - bYear;
  const curStep = bzLuck.steps.find((s) => ageNow >= s.startAge && ageNow < s.startAge + 10) || bzLuck.steps[0];
  const birthMuts = (r.ziwei.birthMutagen || []).map((m) => `${m.star}化${m.mutagen}(${m.palace})`).join('、');
  return [
    {
      system: 'hd', name: '人類圖',
      indicator: `策略「${hdType.strategy}」・權威「${hdAuth.nameZh}」`,
      interpretation: `人類圖不靠單一吉凶日決定出手，而是看「外在機會出現時，你的權威是否給出清明訊號」。時機到了但權威還沒清明，寧可多給幾天檢驗。`,
      basis: `人類圖類型「${hdType.nameZh}」與內在權威「${hdAuth.nameZh}」`,
    },
    {
      system: 'astro', name: '星座',
      indicator: `土星${pts.saturn.signZh}・木星${pts.jupiter.signZh}`,
      interpretation: `在重大時機決策上，可對照下方 AI 提問已算好的未來三年行運相位：木星相關期適合試水溫與擴展，土星相關期適合修補地基與汰弱留強。`,
      basis: '西洋占星本命木土軸與未來三年外行星行運資料',
    },
    {
      system: 'bazi', name: '八字',
      indicator: `大運${bzLuck.forward ? '順排' : '逆排'}・目前參考步「${curStep ? `${curStep.ganName}${curStep.zhiName}（約 ${curStep.startAge} 歲起）` : '—'}」`,
      interpretation: `八字以十年大運定大氣候、流年定當年度事件節奏；換大運前後 1–2 年常是心態或外在環境明顯轉檔的過渡期，適合分階段調整而非一次押滿。`,
      basis: `八字節氣起運（約 ${bzLuck.startAge.years} 歲 ${bzLuck.startAge.months} 個月起運）與大運序列`,
    },
    {
      system: 'ziwei', name: '紫微',
      indicator: h ? `${h.decadal.childhood ? '童限' : `大限${h.decadal.palace}(${h.decadal.range.join('–')}歲)`}・流年${h.yearly.stemBranch}(${h.yearly.palace})` : `生年四化：${birthMuts}`,
      interpretation: h
        ? `紫微以農曆正月初一換年：目前流年重心落在「${h.yearly.palace}」，大限看十年主舞台，流年看年度事件焦點；生年四化（${birthMuts}）則是底層不變的資源與課題流向。`
        : `生年四化為 ${birthMuts}，可作為資源流向（化祿）與需要留心投入（化忌）的長期參照。`,
      basis: `紫微大限、流年命宮與生年四化（${P.length} 宮完整計算）`,
    },
  ];
}

// 核心新功能：輸入一個人生問題 → 四套系統分別解讀＋共識＋矛盾＋依據＋綜合觀察＋責任邊界
export function analyzeQuestion(r, { question = '', category = 'auto' } = {}) {
  const q = String(question || '').trim();
  const detected = category && category !== 'auto' && QUESTION_DOMAINS.some((d) => d.id === category)
    ? { id: category, reason: '由你手動指定主題' }
    : detectQuestionCategory(q);
  const dom = QUESTION_DOMAINS.find((d) => d.id === detected.id) || QUESTION_DOMAINS[0];
  const dims = compareDimensions(r);
  const readings = readByDomain(r, dom.id);
  const boundaryNotice = detectResponsibilityBoundary(q);

  const consensus = [];
  const tensions = [];
  for (const d of dims) {
    if (d.verdict.kind === 'agree' || d.verdict.kind === 'lean') {
      const winner = d.poles[d.verdict.pole];
      const supporters = d.rows.filter((x) => x.pole === d.verdict.pole).map((x) => `${x.name}（${x.value}）`);
      consensus.push({
        id: d.id,
        title: `${d.title}：${d.verdict.label}`,
        summary: `${supporters.join('、')}都指向「${winner}」。`,
        kind: d.verdict.kind,
      });
    } else if (d.verdict.kind === 'split') {
      const groupA = d.rows.filter((x) => x.pole === 'a').map((x) => x.name).join('、');
      const groupB = d.rows.filter((x) => x.pole === 'b').map((x) => x.name).join('、');
      tensions.push({
        id: d.id,
        title: `${d.title}：${d.verdict.label}`,
        summary: `${groupA}偏「${d.poles.a}」，但${groupB}偏「${d.poles.b}」——這往往反映你同時具備兩種需求，在不同壓力或角色下會切換模式。`,
      });
    }
  }

  // 若四個維度中有人投少數票（lean 3 vs 1），也補充為「局部張力」，讓矛盾分析更細緻不掩蓋少數意見
  for (const d of dims) {
    if (d.verdict.kind === 'lean') {
      const minority = d.rows.filter((x) => x.pole && x.pole !== d.verdict.pole);
      if (minority.length) {
        tensions.push({
          id: `${d.id}-minor`,
          title: `${d.title}裡的少數提醒`,
          summary: `雖然多數偏「${d.poles[d.verdict.pole]}」，但${minority.map((m) => `${m.name}（${m.value}）`).join('、')}提醒你留意「${d.poles[minority[0].pole]}」的一面，避免單邊用力過猛。`,
        });
      }
    }
  }

  const ruleNote = r.timeAudit && r.timeAudit.notices.length
    ? ` 另外，這次出生時間有 ${r.timeAudit.notices.length} 項時間邊界提醒（見規則面板），若規則切換會改變盤面，請以雙盤並參、不要單押一種規則。`
    : '';

  const consText = consensus.length
    ? `在「${dom.label}」這個題目上，四套系統在${consensus.map((c) => c.title.split('：')[0]).join('、')}出現較明顯的交叉共識`
    : `在「${dom.label}」這個題目上，四套系統呈現均衡分布，代表你的彈性較大、結果更取決於當下策略`;
  const tensText = tensions.length
    ? `；同時也在${tensions.slice(0, 2).map((t) => t.title.split('：')[0]).join('、')}顯示張力，建議把矛盾當成「設計雙保險（例如先小步驗證再加碼）」的線索，而不是非黑即白的結論。`
    : '；各系統之間沒有明顯對立，重點在把天賦傾向轉成具體可量化的現實步驟。';

  const synthesis = `${consText}${tensText}${ruleNote}`;
  const hdType = TYPES[r.hd.type];
  const hdAuth = AUTHORITIES[r.hd.authority] || { nameZh: r.hd.authority };
  const verificationSteps = [
    `對照共識：回想過去 1 年裡最滿意與最卡關的 2 次選擇，檢查自己當時是否踩到「${hdType.notSelf}」或順著「${hdType.strategy}／${hdAuth.nameZh}」運作。`,
    tensions.length
      ? `對照矛盾：這週針對「${tensions[0].title.split('：')[0]}」記錄 3 次反應，看自己平常傾向哪一邊、壓力大時又滑向哪一邊。`
      : `小步實測：針對「${q ? q.slice(0, 24) + (q.length > 24 ? '…' : '') : dom.label}」，設一個 7 天內、失敗成本很低的最小驗證動作，用真實回饋取代腦中反覆推演。`,
    `回歸現實條件：列出這件事最核心的 3 個現實門檻（時間、金錢、關鍵關係人），確認任何決定都經得起最壞情境的承受度。`,
  ];

  return {
    question: q,
    category: dom.id,
    categoryLabel: dom.label,
    categoryReason: detected.reason,
    readings,
    consensus,
    tensions,
    synthesis,
    verificationSteps,
    boundaryNotice,
    dimensions: dims,
  };
}

// ---- 四套系統多規則差異即時對照（通行標準 vs 真太陽時 vs 晚子時歸當日 vs 夏令時回撥標準時）----
export function compareAllRuleVariants(birth) {
  const baseRules = normalizeCompareRules(birth.rules || {});
  const gz = (p) => (p ? p.ganName + p.zhiName : '—');
  return compareRuleVariants((timeRules) => {
    const mergedRules = {
      ...baseRules,
      ...timeRules,
      manualOffsetMin: baseRules.manualOffsetMin,
    };
    const res = computeAll({ ...birth, rules: mergedRules });
    const soul = ziweiSoulStars(res.ziwei);
    const soulP = soulPalace(res.ziwei);
    return {
      fields: [
        { key: 'clock', system: '時間', label: '東方排盤採用時刻', value: res.timeAudit.easternClockStr },
        { key: 'hd-type', system: '人類圖', label: '類型與人生角色', value: `${TYPES[res.hd.type].nameZh}・${res.hd.profile}` },
        { key: 'astro-asc', system: '星座', label: '太陽／月亮／上升', value: `${res.astro.points.sun.signZh}／${res.astro.points.moon.signZh}／${res.astro.points.asc ? res.astro.points.asc.signZh : '—'}` },
        { key: 'bazi-ym', system: '八字', label: '年柱／月柱（節氣）', value: `${gz(res.bazi.chart.pillars.year)} ${gz(res.bazi.chart.pillars.month)}` },
        { key: 'bazi-day', system: '八字', label: '日柱（日主）', value: gz(res.bazi.chart.pillars.day) },
        { key: 'bazi-hour', system: '八字', label: '時柱', value: gz(res.bazi.chart.pillars.hour) },
        { key: 'ziwei-soul', system: '紫微', label: '命宮宮位與主星', value: `${soulP ? soulP.stem + soulP.branch : ''} ${soul.stars.join('、') || '空宮'}${soul.borrowed ? '(借)' : ''}` },
        { key: 'ziwei-bureau', system: '紫微', label: '五行局', value: res.ziwei.fiveElementsClass },
      ],
    };
  });
}

// 各系統的三個重點（給頁面卡片）
export function keyFacts(r) {
  const hd = r.hd; const a = r.astro.points; const bz = r.bazi.analysis;
  const { stars, borrowed } = ziweiSoulStars(r.ziwei);
  const mt = MAJOR_TEXT[stars[0]];
  return {
    hd: [['類型', TYPES[hd.type].nameZh], ['策略', TYPES[hd.type].strategy], ['人生角色', PROFILES[hd.profile] ? PROFILES[hd.profile].nameZh : hd.profile]],
    astro: [['太陽', a.sun.signZh], ['月亮', a.moon.signZh], ['上升', a.asc ? a.asc.signZh : '—']],
    bazi: [['日主', `${bz.dayGanName}（${bz.dayWuxing}）`], ['強弱傾向', STRENGTH_SHORT[bz.strength.tendency] || bz.strength.tendency], ['五行最多', topWuxing(bz)]],
    ziwei: [['命宮主星', (stars.join('、') || '無主星') + (borrowed ? '（借對宮）' : '')], ['主星關鍵字', mt ? mt.key : '—'], ['事業宮主星', palaceStars(r.ziwei, officerPalace(r.ziwei)).stars.join('、') || '無主星']],
  };
}

const STRENGTH_SHORT = { 偏強: '偏強（習慣靠自己扛）', 偏弱: '偏弱（擅長借力配合）', 中和: '中和（能攻能守）' };

function topWuxing(bz) {
  const pct = bz.wuxing.percent;
  const k = Object.keys(pct).sort((x, y) => pct[y] - pct[x])[0];
  return `${k} ${Math.round(pct[k])}%`;
}

const pad = (n) => String(n).padStart(2, '0');

// 合併成一份「給 AI 的完整提問」資料：
// - 預設呼叫 compareBriefData(r, { hidePersonal, today }) 維持 100% 既有相容
// - 進階參數：{ depth: 'standard'|'pro'|'consultant', question, questionCategory, ruleDiff, consultantNotes, checklistDone }
//   會清楚分區標示「計算事實」與「主觀詮釋線索」，並保留透明責任邊界。
const SKIP_COLS = ['雜曜', '對宮；三合', '宮干飛化', '納音', '逆行'];
export function compareBriefData(r, {
  hidePersonal = false,
  today,
  depth = 'standard',
  question = '',
  questionCategory = 'auto',
  ruleDiff = null,
  consultantNotes = '',
  checklistDone = [],
} = {}) {
  const b = r.birth; const day = today || todayStr(); const G = +day.slice(0, 4);
  const ta = r.timeAudit;
  const basic = [`${hidePersonal ? '' : `國曆 ${b.y}-${pad(b.mo)}-${pad(b.d)} ${pad(b.h)}:${pad(b.mi)} 出生，${b.city.zh}，`}${b.gender === 'female' ? '女' : '男'}${hidePersonal ? '（生日已隱去）' : ''}`];
  if (ta) {
    basic.push(`排盤時間與規則（計算事實）：${ta.summaryLine}`);
    if (ta.isDst || ta.isTaiwanJst || ta.isLateZi || ta.boundaryDistMin <= 15) {
      basic.push(`時間邊界檢核：距時辰交界 ${ta.boundaryDistMin} 分、真太陽時校正 ${ta.trueSolarCorrMin >= 0 ? '+' : ''}${ta.trueSolarCorrMin} 分`);
    }
  }
  const opt = { hidePersonal: true, today: day };
  const subs = [
    ['人類圖', hdBriefData(r.hd, opt)],
    ['星座', astroBriefData(r.astro, { y: b.y, mo: b.mo, d: b.d, h: b.h, mi: b.mi, cityName: b.city.zh }, opt)],
    ['八字', baziBriefData(r.bazi.chart, r.bazi.analysis, { y: b.y, mo: b.mo, d: b.d, h: b.h, mi: b.mi, city: b.city, gender: b.gender }, opt)],
    ['紫微', ziweiBriefData(r.ziwei, opt)],
  ];
  const slim = (t) => { const keep = t.head.map((h, i) => (SKIP_COLS.includes(h) ? -1 : i)).filter((i) => i >= 0); return { head: keep.map((i) => t.head[i]), rows: t.rows.map((row) => keep.map((i) => row[i])) }; };
  const sections = [{ heading: '出生資料與排盤規則（計算事實）', lines: basic }];
  for (const [name, data] of subs) for (const sec of data.sections) {
    const heading = `${name}：${sec.heading.replace(/（.*$/, '').replace(name, '基本')}`;
    const lines = sec.lines && sec.lines.filter((l) => !l.includes('生日已隱去') || l.includes('時辰')).map((l) => l.replace('（生日已隱去）', ''));
    sections.push({ ...sec, heading, ...(lines ? { lines } : {}), ...(sec.table ? { table: slim(sec.table) } : {}) });
  }
  const dims = compareDimensions(r);
  sections.push({
    heading: '網站整理的對照（只取每套最接近的一個指標，當線索看，以上面的資料為準）',
    table: {
      head: ['面向', ...SYSTEMS.map((s) => s.name), '結果'],
      rows: dims.map((d) => [d.title, ...d.rows.map((x) => (x.pole ? `${d.poles[x.pole]}（${x.value}）` : `沒有明顯傾向（${x.value}）`)), d.verdict.label]),
    },
  });

  if (depth === 'pro' || depth === 'consultant' || question) {
    const qa = analyzeQuestion(r, { question, category: questionCategory });
    sections.push({
      heading: `針對問題的四套初步線索（主觀詮釋參考｜主題：${qa.categoryLabel}）`,
      lines: [
        ...(qa.question ? [`核心提問：${qa.question}`] : []),
        ...qa.readings.map((rd) => `${rd.name}（${rd.indicator}）：${rd.interpretation}`),
        ...(qa.consensus.length ? [`共識線索：${qa.consensus.map((c) => c.title).join('；')}`] : []),
        ...(qa.tensions.length ? [`矛盾與張力：${qa.tensions.map((t) => t.title).join('；')}`] : []),
      ],
    });
    if (ruleDiff && ruleDiff.anyChanged) {
      sections.push({
        heading: '不同時間規則造成的盤面差異（計算事實）',
        lines: ruleDiff.rows.filter((x) => x.changed).map((row) => `${row.system}「${row.label}」：${ruleDiff.variants.map((v, i) => `${v.label}=${row.values[i]}`).join('／')}`),
      });
    }
    if (depth === 'consultant' && (consultantNotes || (checklistDone && checklistDone.length))) {
      const cLines = [];
      if (checklistDone && checklistDone.length) cLines.push(`顧問檢核進度：已完成 ${checklistDone.length} 項資料與邊界確認`);
      if (consultantNotes && consultantNotes.trim()) cLines.push(`會談／個人筆記：${consultantNotes.trim()}`);
      sections.push({ heading: '顧問筆記與會談脈絡', lines: cLines });
    }
  }

  const out = subs.filter(([, d]) => d.outlook).map(([name, d]) => [name, d.outlook]); const late = out.filter(([, o]) => o.now < G);
  const outlook = out.length ? {
    today: day, thisYear: G, now: G, daysLeft: Math.round((Date.UTC(G + 1, 0, 1) - Date.UTC(G, +day.slice(5, 7) - 1, +day.slice(8, 10))) / 86400000), end: `${G}-12-31`, months: true,
    rule: '紫微從農曆正月初一換年，八字從立春換年，星座和人類圖用國曆年；人類圖沒有流年，看的是慢行星走到的閘門',
    years: [0, 1, 2, 3].map((k) => ({ year: G + k, title: `${G + k} 年`, lines: out.map(([name, o]) => { const y = o.years.find((v) => v.year === G + k); return y ? `${name}：${y.short}` : ''; }).filter(Boolean) })),
    turns: [...late.map(([name, o]) => `${name}的 ${G - 1} 年還沒走完，走到 ${o.end} 為止：${o.years[0].short}`), ...out.flatMap(([name, o]) => (o.turns || []).map((t) => `${name}：${t}`))],
  } : null;

  const caveats = [
    ...subs.flatMap(([name, data]) => (data.caveats || []).map((c) => `${name}：${c}`)),
    ...(ta && ta.notices.length ? ta.notices.map((n) => `時間邊界：${n}`) : []),
    '責任邊界：上面排好的星曆、四柱、十二宮與規則差異屬於程式計算事實；後續對性格、選擇與未來節奏的建議屬於主觀詮釋與檢驗假設，涉及醫療、法律、大額財務或心理危機時，請務必回到對應專業與現實條件。',
  ];

  const lensByDepth = {
    standard: '四套各自怎麼看由你決定，不必宣布哪一套比較準；回答時請清楚分開「排盤計算事實」與「你的推論詮釋」，並指出可由現實經驗驗證的觀察點。',
    pro: '請以「計算事實 → 四套共識與矛盾 → 貼合問題的推論假設 → 現實驗證指標」的結構展開；若不同時間規則會改變結果，請同時交代兩種可能，保持清楚的專業與責任邊界。',
    consultant: '請站在跨體系解盤顧問的視角，整理成可用於 1 對 1 對話的結構化提綱：先列客觀盤勢事實，再列共識、矛盾轉化成的提問、具體現實行動選項與應提醒的專業邊界。',
  };

  return {
    system: '四套系統對照',
    role: depth === 'consultant'
      ? '同時熟悉人類圖、西洋占星、八字與紫微斗數，並重視結構化提問與專業責任邊界的跨體系顧問'
      : '看過上千張盤、同時熟悉人類圖、西洋占星、八字和紫微斗數的老師',
    basis: '哪一套系統的哪個計算指標',
    lens: lensByDepth[depth] || lensByDepth.standard,
    lead: ['cross'],
    title: `${b.name && !hidePersonal ? b.name + '的' : '我的'}四套命盤（人類圖、星座、八字、紫微斗數）`,
    source: '排盤：swanky.github.io/explore/compare/，四套系統都在同一份出生資料上計算',
    name: (!hidePersonal && b.name) || '',
    person: b.name && !hidePersonal ? [`請叫我${b.name}`] : [],
    sections, outlook, caveats,
  };
}
