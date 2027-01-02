// core-time-rules.js — 歷史時區、夏令時間（DST）、真太陽時與換日規則的統一解析與差異比較層。
// 共用於 /explore/compare/（四套對照）、/bazi/（八字）與任何需要透明呈現時間邊界的工具。
// 所有運算皆為純函式（Node 與瀏覽器共用），直接複用已通過 golden 驗證的 core-timezone 與 bazi-pillars 公式。
import { zonedToUtc, zonedToUtcManual, isDstWallTime } from './core-timezone.js';
import { equationOfTimeMin } from '../bazi/bazi-pillars.js';

const pad2 = (n) => String(n).padStart(2, '0');
const DAY_MIN = 1440;

export const DEFAULT_TIME_RULES = {
  dstPolicy: 'wall',      // 'wall'（依當時鐘錶） | 'standard'（夏令時撥回標準時間 -1h）
  trueSolar: false,       // false（標準鐘錶時） | true（經度差＋均時差校正）
  dayBoundary: 'zi23',    // 'zi23'（23:00 換日，通行） | 'late-zi'（23:00–23:59 晚子時仍算當日）
  manualOffsetMin: null,  // 選填：手動指定 UTC 偏移分鐘數（如 480＝UTC+8）；null 則依城市 IANA 歷史時區
};

export function normalizeTimeRules(raw = {}) {
  const r = raw || {};
  const manual = r.manualOffsetMin != null && r.manualOffsetMin !== '' && Number.isFinite(Number(r.manualOffsetMin))
    ? Math.max(-720, Math.min(840, Math.round(Number(r.manualOffsetMin))))
    : null;
  return {
    dstPolicy: r.dstPolicy === 'standard' ? 'standard' : 'wall',
    trueSolar: !!r.trueSolar,
    dayBoundary: r.dayBoundary === 'late-zi' ? 'late-zi' : 'zi23',
    manualOffsetMin: manual,
  };
}

// 將當地日期時間平移 deltaMin 分鐘（可跨日／跨月／跨年）
export function shiftWallClock(y, mo, d, h, mi, deltaMin) {
  const ms = Date.UTC(y, mo - 1, d, h, mi) + Math.round(deltaMin) * 60000;
  const dt = new Date(ms);
  return {
    y: dt.getUTCFullYear(),
    mo: dt.getUTCMonth() + 1,
    d: dt.getUTCDate(),
    h: dt.getUTCHours(),
    mi: dt.getUTCMinutes(),
  };
}

export function formatClock({ y, mo, d, h, mi }) {
  return `${y}-${pad2(mo)}-${pad2(d)} ${pad2(h)}:${pad2(mi)}`;
}

// 距離最近一個兩小時時辰交界（奇數整點 1,3,5,...,23）的分鐘數
export function minutesToShichenBoundary(h, mi = 0) {
  const total = ((h * 60 + mi) % DAY_MIN + DAY_MIN) % DAY_MIN;
  let best = DAY_MIN;
  for (let b = 60; b < DAY_MIN; b += 120) {
    const diff = Math.abs(total - b);
    const wrapped = Math.min(diff, DAY_MIN - diff);
    if (wrapped < best) best = wrapped;
  }
  return best;
}

// 估算該城市該年的「標準時區偏移（不含夏令時）」，供計算夏令時差值與台灣歷史 JST 說明
function standardOffsetMinOf(y, tzId) {
  try {
    const jan = zonedToUtc(y, 1, 15, 12, 0, tzId).offsetMin;
    const jul = zonedToUtc(y, 7, 15, 12, 0, tzId).offsetMin;
    return Math.min(jan, jul);
  } catch {
    return null;
  }
}

function formatOffset(min) {
  const sign = min < 0 ? '-' : '+';
  const abs = Math.abs(min);
  return `UTC${sign}${pad2(Math.floor(abs / 60))}:${pad2(abs % 60)}`;
}

// 完整稽核一筆出生時間的歷史時區、DST、台灣日治 JST、經度差、均時差與真太陽時邊界
export function inspectBirthTime(birth, rawRules = {}) {
  const rules = normalizeTimeRules(rawRules);
  const { y, mo, d, h = 12, mi = 0, city } = birth;
  const tzId = (city && city.tz) || 'Asia/Taipei';
  const lon = city && city.lon != null ? Number(city.lon) : null;
  const placeName = (city && city.zh) || tzId;

  const tzInfo = rules.manualOffsetMin != null
    ? zonedToUtcManual(y, mo, d, h, mi, rules.manualOffsetMin)
    : zonedToUtc(y, mo, d, h, mi, tzId);

  const stdOffset = rules.manualOffsetMin != null ? rules.manualOffsetMin : standardOffsetMinOf(y, tzId);
  const isDst = rules.manualOffsetMin == null && isDstWallTime(y, mo, d, h, mi, tzId);
  const dstDeltaMin = isDst && stdOffset != null ? Math.max(0, tzInfo.offsetMin - stdOffset) : 0;

  // 台灣 1937-10-01 ~ 1945-09-21 屬日治時期採用日本標準時 UTC+9（非夏令時，但比現今台北標準時快 1 小時）
  const dateKey = `${y}-${pad2(mo)}-${pad2(d)}`;
  const isTaiwanJst = tzId === 'Asia/Taipei' && dateKey >= '1937-10-01' && dateKey < '1945-09-21';

  // 若使用者選擇「夏令時撥回標準時間」，對八字／紫微等傳統鐘錶系統減去夏令時差（一般為 60 分）
  const wallBase = (rules.dstPolicy === 'standard' && dstDeltaMin > 0)
    ? shiftWallClock(y, mo, d, h, mi, -dstDeltaMin)
    : { y, mo, d, h, mi };
  const effectiveOffsetMin = (rules.dstPolicy === 'standard' && dstDeltaMin > 0)
    ? tzInfo.offsetMin - dstDeltaMin
    : tzInfo.offsetMin;

  // 真太陽時：經度差 4 × lon − effectiveOffsetMin ＋ 均時差
  const eotMin = equationOfTimeMin(wallBase.y, wallBase.mo, wallBase.d);
  const lonCorrMin = lon != null ? (4 * lon - effectiveOffsetMin) : 0;
  const trueSolarCorrMin = lon != null ? (lonCorrMin + eotMin) : 0;
  const trueSolarClock = lon != null ? shiftWallClock(wallBase.y, wallBase.mo, wallBase.d, wallBase.h, wallBase.mi, trueSolarCorrMin) : wallBase;

  // 東方曆法系統（八字日時柱、紫微時辰）實際採用的牆鐘時刻
  const easternClock = rules.trueSolar && lon != null ? trueSolarClock : wallBase;
  const boundaryDistMin = minutesToShichenBoundary(easternClock.h, easternClock.mi);
  const isLateZi = easternClock.h === 23;

  // 天文系統（人類圖、星座、八字節氣年月柱）實際採用的 UTC 時刻
  // 若選 dstPolicy='standard'，表示使用者判定原紀錄已是夏令時撥快、實際應回撥為標準時間（UTC 亦減 dstDeltaMin）
  // 但預設 dstPolicy='wall' 時，IANA 已自動還原正確 UTC。
  const effectiveUtcMs = tzInfo.utcMs;

  const notices = [];
  if (isDst) {
    notices.push(`${placeName}在 ${dateKey} 實施夏令時間（${tzInfo.labelZh}，比標準時快 ${dstDeltaMin || 60} 分鐘）。人類圖與星座已自動換算為 UTC；八字與紫微在「維持鐘錶時間」與「撥回標準時間」之間可能有 1 個時辰差異。`);
  }
  if (isTaiwanJst) {
    notices.push('1937 年 10 月至 1945 年 9 月台灣採 UTC+09:00（比現今標準時快 1 小時），歷史時區引擎已自動納入此偏移。');
  }
  if (tzInfo.status === 'ambiguous') {
    notices.push('此時段落在秋季夏令時結束的「重複一小時」內，系統預設採較早的一次 UTC 時刻；建議比較前後一小時差異。');
  }
  if (tzInfo.status === 'gap') {
    notices.push('此時段落在春季夏令時開始撥快跳過的空缺時段，系統依順移慣例換算；請確認出生證明是否為標準時間。');
  }
  if (isLateZi) {
    notices.push(`時間落在晚子時（23:00–23:59）：目前規則為「${rules.dayBoundary === 'late-zi' ? '晚子時歸當日' : '23:00 換日算隔天'}」，八字日柱與紫微日期會隨此規則改變。`);
  }
  if (boundaryDistMin <= 15) {
    notices.push(`距離時辰交界僅 ${boundaryDistMin} 分鐘，記錄誤差或開啟真太陽時（校正 ${trueSolarCorrMin >= 0 ? '+' : ''}${Math.round(trueSolarCorrMin)} 分鐘）就可能跨進相鄰時辰。`);
  }

  return {
    rules,
    placeName,
    tzId,
    lon,
    utcMs: effectiveUtcMs,
    utcIso: new Date(effectiveUtcMs).toISOString().replace('.000Z', ' UTC'),
    offsetMin: tzInfo.offsetMin,
    offsetText: formatOffset(tzInfo.offsetMin),
    tzStatus: tzInfo.status,
    tzLabelZh: tzInfo.labelZh,
    isDst,
    dstDeltaMin,
    isTaiwanJst,
    eotMin: Math.round(eotMin * 10) / 10,
    lonCorrMin: Math.round(lonCorrMin * 10) / 10,
    trueSolarCorrMin: Math.round(trueSolarCorrMin * 10) / 10,
    inputClock: { y, mo, d, h, mi },
    inputClockStr: formatClock({ y, mo, d, h, mi }),
    wallBaseClock: wallBase,
    wallBaseStr: formatClock(wallBase),
    trueSolarClock,
    trueSolarStr: formatClock(trueSolarClock),
    easternClock,
    easternClockStr: formatClock(easternClock),
    boundaryDistMin,
    isLateZi,
    notices,
    summaryLine: [
      `${placeName} ${tzInfo.labelZh}`,
      rules.dstPolicy === 'standard' && dstDeltaMin ? `夏令時已回撥 -${dstDeltaMin} 分` : null,
      rules.trueSolar && lon != null ? `真太陽時（${trueSolarCorrMin >= 0 ? '+' : ''}${Math.round(trueSolarCorrMin)} 分 → ${formatClock(trueSolarClock).slice(11)}）` : '標準鐘錶時',
      rules.dayBoundary === 'late-zi' ? '晚子時歸當日' : '23:00 換日',
    ].filter(Boolean).join('・'),
  };
}

// 預設四組可供一鍵對照的專業規則變體
export const RULE_VARIANTS = [
  { id: 'baseline', label: '通行標準', desc: '當地鐘錶時間・23:00 換日・不套真太陽時', rules: { dstPolicy: 'wall', trueSolar: false, dayBoundary: 'zi23' } },
  { id: 'true-solar', label: '啟用真太陽時', desc: '依出生地經度差＋均時差校正時辰', rules: { dstPolicy: 'wall', trueSolar: true, dayBoundary: 'zi23' } },
  { id: 'late-zi', label: '晚子時歸當日', desc: '23:00–23:59 日柱與紫微仍算當日', rules: { dstPolicy: 'wall', trueSolar: false, dayBoundary: 'late-zi' } },
  { id: 'dst-standard', label: '夏令時撥回標準時', desc: '若遇夏令時間，東方排盤減去夏令時差', rules: { dstPolicy: 'standard', trueSolar: false, dayBoundary: 'zi23' } },
];

// 通用規則差異比對：computeSnapshot(rules) 回傳 { label, fields: [{ key, label, value }] }
// 回傳 { variants, rows: [{ key, label, values, changed }] , changedCount, anyChanged }
export function compareRuleVariants(computeSnapshot, extraVariants = null) {
  const list = extraVariants || RULE_VARIANTS;
  const snapshots = list.map((v) => ({ ...v, snap: computeSnapshot(normalizeTimeRules(v.rules)) }));
  const fieldDefs = snapshots[0].snap.fields || [];
  const rows = fieldDefs.map((f, idx) => {
    const values = snapshots.map((s) => (s.snap.fields[idx] ? s.snap.fields[idx].value : '—'));
    const baseVal = values[0];
    const changed = values.some((val) => val !== baseVal);
    return { key: f.key, system: f.system || '', label: f.label, values, changed };
  });
  const changedCount = rows.filter((r) => r.changed).length;
  return {
    variants: list.map(({ id, label, desc }) => ({ id, label, desc })),
    rows,
    changedCount,
    anyChanged: changedCount > 0,
  };
}
