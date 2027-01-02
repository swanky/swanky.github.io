// ziwei-export.js — 紫微命盤結構化文字匯出與本機命例簿（純函式核心，DOM-free 可在 Node 測試）。
// 所有命例均只儲存在使用者瀏覽器本機儲存空間，絕不上傳。
import { sanFangSiZheng, soulPalace } from './ziwei-engine.js';
import { describeRules } from './ziwei-rules.js';

const CASEBOOK_KEY = 'swk:ziwei-casebook:v1';
const MAX_CASES = 60;

const starLine = (s) => s.name + (s.brightness ? `(${s.brightness})` : '') + (s.mutagen ? `[化${s.mutagen}]` : '');

// 產生完整、乾淨的繁體中文純文字命盤書（可直接存檔、列印或貼給任何 AI 參考）
export function buildZiweiTextReport(chart, { name = '', bazi = null, horoscope = null, trueSolar = null, hidePersonal = false } = {}) {
  const P = chart.palaces;
  const soul = soulPalace(chart);
  const order = Array.from({ length: 12 }, (_, i) => (soul.index - i + 12) % 12);
  const h = horoscope || chart.horoscope;
  const lines = [];

  lines.push(`# ${name && !hidePersonal ? `${name}的` : ''}紫微斗數完整命盤`);
  lines.push(`排盤來源：史旺基自我探索實驗室（swanky.github.io/ziwei）`);
  lines.push(`流派規則：${describeRules(chart.rules)}（規則碼 ${chart.ruleCode}）`);
  lines.push('');

  lines.push('## 基本資料');
  if (hidePersonal) {
    lines.push(`- 性別與陰陽：${chart.yinYangGender}・${chart.fiveElementsClass}（出生日期與姓名已隱去）`);
    lines.push(`- 出生時辰：${chart.timeName}（${chart.timeRange}）`);
  } else {
    lines.push(`- 姓名／稱呼：${name || '匿名'}`);
    lines.push(`- 性別與陰陽：${chart.yinYangGender}・${chart.fiveElementsClass}`);
    lines.push(`- 國曆出生：${chart.solarDate} ${String(chart.input.hour).padStart(2, '0')}:${String(chart.input.minute || 0).padStart(2, '0')}（${chart.timeName}）`);
    if (trueSolar) {
      lines.push(`- 真太陽時：${trueSolar.year}-${String(trueSolar.month).padStart(2, '0')}-${String(trueSolar.day).padStart(2, '0')} ${String(trueSolar.hour).padStart(2, '0')}:${String(trueSolar.minute).padStart(2, '0')}（校正 ${trueSolar.correctionMin >= 0 ? '+' : ''}${trueSolar.correctionMin} 分）`);
    }
    lines.push(`- 農曆出生：${chart.lunarDate} ${chart.timeName}`);
  }
  lines.push(`- 命主：${chart.soul}｜身主：${chart.body}｜子斗：${chart.ziDou}${chart.originalPalaceName ? `｜來因宮：${chart.originalPalaceName}` : ''}`);
  lines.push(`- 生年四化：${chart.birthMutagen.map((m) => `${m.star}化${m.mutagen}（${m.palace}）`).join('、')}`);
  lines.push('');

  if (bazi) {
    lines.push('## 八字四柱與大運');
    lines.push(`- 節氣四柱：${bazi.solarStr}`);
    lines.push(`- 非節氣四柱（農曆月）：${bazi.nonJieqiStr}${bazi.pillarsDiffer ? '（與節氣四柱不同）' : ''}`);
    lines.push(`- 日主：${bazi.analysis.dayGanName}（${bazi.analysis.dayWuxing}），強弱傾向：${bazi.analysis.strength.tendency}`);
    lines.push(`- 起運：出生後 ${bazi.luck.years}年 ${bazi.luck.months}月 ${bazi.luck.days}天（${bazi.luck.forward ? '順排' : '逆排'}，約 ${bazi.luck.exactStartDate}）`);
    lines.push(`- 八步大運：${bazi.luck.steps.map((s) => `${s.gzName}[${s.tenGod}] ${s.nominalAge}歲(${s.startYear})`).join(' → ')}`);
    lines.push('');
  }

  lines.push('## 十二宮完整星曜與十二神');
  for (const idx of order) {
    const p = P[idx];
    const sf = sanFangSiZheng(idx);
    const marks = [p.isSoul && '命宮', p.isBody && '身宮', p.isOriginal && '來因宮'].filter(Boolean);
    const sh = [
      ...p.selfHua.outward.map((x) => `離心自化${x.mutagen}(${x.star})`),
      ...p.selfHua.inward.map((x) => `向心自化${x.mutagen}(${x.star}→對宮${x.targetPalaceName})`),
    ];
    lines.push(`### ${p.name}（${p.stem}${p.branch}・${p.direction}${marks.length ? `・${marks.join('／')}` : ''}）`);
    lines.push(`- 主星：${p.major.map(starLine).join('、') || '空宮（借對宮 ' + (P[sf.opposite].major.map(starLine).join('、') || '空宮') + '）'}`);
    lines.push(`- 輔星：${p.minor.map(starLine).join('、') || '無'}`);
    lines.push(`- 雜曜：${(p.adjective || []).join('、') || '無'}`);
    lines.push(`- 十二神：長生【${p.changsheng12}】｜博士【${p.boshi12}】｜將前【${p.jiangqian12}】｜歲前【${p.suiqian12}】`);
    lines.push(`- 運限歲數：大限 ${p.decadal ? p.decadal.join('–') : '—'} 歲｜流年 ${(p.yearlyAges || []).join(',')}｜小限 ${(p.ages || []).slice(0, 5).join(',')}`);
    lines.push(`- 宮干飛化（${p.stem}）：${p.flying.targets.map((t) => `${t.mutagen}:${t.star}→${t.palaceName}${t.isSelf ? '(自化)' : t.isOpposite ? '(對宮)' : ''}`).join('；')}`);
    if (sh.length) lines.push(`- 自化：${sh.join('；')}`);
  }
  lines.push('');

  lines.push('## 全盤離心與向心自化彙整');
  lines.push(`- 離心自化（本宮化出）：${chart.allSelfHua.outward.map((x) => `${x.stemBranch}${x.palaceName}・${x.star}自化${x.mutagen}`).join('；') || '無'}`);
  lines.push(`- 向心自化（射向對宮）：${chart.allSelfHua.inward.map((x) => `${x.stemBranch}${x.palaceName}→${x.targetPalaceName}・${x.star}向心${x.mutagen}`).join('；') || '無'}`);
  lines.push('');

  if (chart.patterns && chart.patterns.length) {
    lines.push('## 結構格局線索（傾向參考，不斷吉凶）');
    for (const pt of chart.patterns) lines.push(`- ${pt.name}：${pt.basis}`);
    lines.push('');
  }

  if (h) {
    lines.push(`## 檢視運限疊盤（${h.solarDate}・農曆${h.lunarDate}・虛歲 ${h.nominalAge != null ? h.nominalAge : '—'}）`);
    lines.push(`- 大限：${h.decadal.childhood ? `童限（虛歲 ${h.decadal.firstAge} 歲起大限）` : `${h.decadal.range ? h.decadal.range.join('–') : ''}歲`}，在${h.decadal.palace}（${h.decadal.stemBranch}），四化：${h.decadal.mutagen.map((m) => `${m.star}化${m.mutagen}→${m.palace}`).join('、')}`);
    if (h.age) lines.push(`- 小限：虛歲 ${h.age.nominalAge} 歲，在${h.age.palace}（${h.age.stemBranch}）`);
    lines.push(`- 流年：${h.yearly.stemBranch}年，流命在${h.yearly.palace}（流年斗君在${h.flowDouJun}），四化：${h.yearly.mutagen.map((m) => `${m.star}化${m.mutagen}→${m.palace}`).join('、')}`);
    if (h.monthly) lines.push(`- 流月：${h.monthly.stemBranch}月，在${h.monthly.palace}，四化：${h.monthly.mutagen.map((m) => `${m.star}化${m.mutagen}→${m.palace}`).join('、')}`);
    if (h.daily) lines.push(`- 流日：${h.daily.stemBranch}日，在${h.daily.palace}`);
    if (h.hourly) lines.push(`- 流時：${h.hourly.stemBranch}（${h.hourly.timeName}），在${h.hourly.palace}`);
    if (h.mutagenStack && h.mutagenStack.length) {
      lines.push('- 多層四化疊聚宮位：');
      for (const st of h.mutagenStack) {
        lines.push(`  • ${st.stemBranch}${st.palaceName}【${st.tag}】：${st.items.map((x) => `${x.layer}${x.star}化${x.mutagen}`).join('＋')}`);
      }
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('說明：本命盤在你的瀏覽器本機完成運算，資料未上傳；命理僅作自我反思與觀察參考，非命定判斷。');
  return lines.join('\n');
}

// ---- 本機命例簿（純函式操作，可注入 mock storage 測試）----
function getStore(storage) {
  if (storage) return storage;
  try { return globalThis.localStorage; } catch { return null; }
}

export function loadCases(storage) {
  const st = getStore(storage);
  if (!st) return [];
  try {
    const raw = JSON.parse(st.getItem(CASEBOOK_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((c) => c && c.id && c.y && c.mo && c.d) : [];
  } catch {
    return [];
  }
}

function writeCases(list, storage) {
  const st = getStore(storage);
  if (!st) return false;
  try {
    st.setItem(CASEBOOK_KEY, JSON.stringify(list.slice(0, MAX_CASES)));
    return true;
  } catch {
    return false;
  }
}

export function saveCase(entry, storage) {
  const list = loadCases(storage);
  const id = entry.id || `zw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const item = {
    id,
    label: String(entry.label || entry.name || `${entry.y}-${String(entry.mo).padStart(2, '0')}-${String(entry.d).padStart(2, '0')}`).slice(0, 40),
    y: Number(entry.y), mo: Number(entry.mo), d: Number(entry.d),
    h: Number(entry.h), mi: Number(entry.mi || 0),
    gender: entry.gender === 'male' ? 'male' : 'female',
    cityZh: String(entry.cityZh || '台北市'),
    useTrueSolar: Boolean(entry.useTrueSolar),
    calendar: entry.calendar === 'lunar' ? 'lunar' : 'solar',
    isLeapMonth: Boolean(entry.isLeapMonth),
    name: String(entry.name || '').slice(0, 40),
    note: String(entry.note || '').slice(0, 120),
    ruleCode: String(entry.ruleCode || ''),
    savedAt: new Date().toISOString().slice(0, 10),
  };
  const next = [item, ...list.filter((c) => c.id !== id)].slice(0, MAX_CASES);
  writeCases(next, storage);
  return { item, list: next };
}

export function deleteCase(id, storage) {
  const next = loadCases(storage).filter((c) => c.id !== id);
  writeCases(next, storage);
  return next;
}

export function clearCases(storage) {
  writeCases([], storage);
  return [];
}

export function exportCasesText(storage) {
  return JSON.stringify({ format: 'swanky-ziwei-casebook', version: 1, exportedAt: new Date().toISOString().slice(0, 10), cases: loadCases(storage) }, null, 2);
}

export function importCasesText(text, storage) {
  let parsed;
  try { parsed = JSON.parse(String(text || '')); } catch { return { ok: false, error: '備份檔內容無法讀取，請確認選擇的是本站匯出的命例備份檔。' }; }
  const arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.cases) ? parsed.cases : null);
  if (!arr) return { ok: false, error: '備份檔格式不符，找不到命例清單。' };
  const valid = arr.filter((c) => c && Number.isInteger(Number(c.y)) && Number.isInteger(Number(c.mo)) && Number.isInteger(Number(c.d)));
  if (!valid.length) return { ok: false, error: '備份檔裡沒有可匯入的命例。' };
  const existing = loadCases(storage);
  const byId = new Map(existing.map((c) => [c.id, c]));
  let added = 0;
  for (const raw of valid) {
    const id = raw.id || `imp-${raw.y}-${raw.mo}-${raw.d}-${raw.h}-${raw.gender}`;
    if (!byId.has(id)) added += 1;
    byId.set(id, {
      id,
      label: String(raw.label || raw.name || `${raw.y}-${raw.mo}-${raw.d}`).slice(0, 40),
      y: Number(raw.y), mo: Number(raw.mo), d: Number(raw.d),
      h: Number(raw.h || 0), mi: Number(raw.mi || 0),
      gender: raw.gender === 'male' ? 'male' : 'female',
      cityZh: String(raw.cityZh || '台北市'),
      useTrueSolar: Boolean(raw.useTrueSolar),
      calendar: raw.calendar === 'lunar' ? 'lunar' : 'solar',
      isLeapMonth: Boolean(raw.isLeapMonth),
      name: String(raw.name || '').slice(0, 40),
      note: String(raw.note || '').slice(0, 120),
      ruleCode: String(raw.ruleCode || ''),
      savedAt: String(raw.savedAt || new Date().toISOString().slice(0, 10)),
    });
  }
  const merged = [...byId.values()].slice(0, MAX_CASES);
  writeCases(merged, storage);
  return { ok: true, count: valid.length, added, list: merged };
}
