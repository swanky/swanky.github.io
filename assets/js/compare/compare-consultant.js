// compare-consultant.js — 跨體系顧問模式（逐步解盤教學、互動檢核清單、本機個案庫、筆記與完整報告匯出）。
// 純前端本機儲存（資料絕不上傳），所有渲染與報告組裝為純函式（Node 測試與瀏覽器共用）。
import { SYSTEMS } from './compare-core.js';

const STORAGE_KEY = 'swk:compare-cases:v1';
const MAX_CASES = 60;

// ---- 1. 五步結構化跨體系解盤教學 ----
export const CONSULTANT_STEPS = [
  {
    step: 1,
    id: 'verify-time',
    title: '核對時間邊界與規則敏感度',
    goal: '先確認出生時間是否遇到歷史時區、夏令時間、真太陽時或晚子時邊界，避免把規則差異誤當性格。',
    action: '切換「專業規則比對」檢視四種常見規則是否會改變八字日柱、紫微命宮或上升星座；若有變動，請先核對出生證明並記錄兩種假設。',
  },
  {
    step: 2,
    id: 'scan-anchors',
    title: '建立四套系統的客觀錨點（計算事實）',
    goal: '先整理四套系統可重算驗證的核心結構，不急著貼標籤或斷吉凶。',
    action: '記下人類圖類型與權威、星座太陽／月亮／上升、八字日主與月令、紫微命宮與生年四化，確認這四組客觀資料無誤。',
  },
  {
    step: 3,
    id: 'cross-examine',
    title: '找出共識與矛盾，把矛盾翻成好問題',
    goal: '四套一致之處往往是當事人最明顯的慣性；彼此分歧之處，通常對應「內在需求」與「外在角色」的拉扯。',
    action: '挑出 1–2 個一致點先和當事人核對共鳴，再針對分歧點提問：「你在高壓時比較像哪一邊？平常又比較像哪一邊？」',
  },
  {
    step: 4,
    id: 'anchor-question',
    title: '回到具體人生問題與現實條件',
    goal: '命盤只描述傾向與節奏，決策仍要放回當事人的財務、人際、時間與風險承受度。',
    action: '把「問題分論」裡的四套角度對照當事人目前真的能調整的選項，整理出 2–3 條可執行的假設與觀察指標。',
  },
  {
    step: 5,
    id: 'boundary-action',
    title: '收斂未來節奏、7 天驗證與責任邊界',
    goal: '讓對方帶著具體行動與自我觀察離開，而不是帶著宿命焦慮或依賴離開。',
    action: '對照未來三年節奏轉折，定下一個 7 天內就能做的小實驗；若涉及醫療、法律、投資買賣或重大心理危機，明確提醒尋求對應專業。',
  },
];

// ---- 2. 顧問檢核清單（10 項，涵蓋資料品質、跨體系推論與倫理邊界）----
export const CHECKLIST_ITEMS = [
  { id: 'c1', step: 1, text: '已確認出生日期、時間來源（出生證明或口述）與出生地城市' },
  { id: 'c2', step: 1, text: '已檢視歷史時區／夏令時間／真太陽時／晚子時是否影響四套結果' },
  { id: 'c3', step: 2, text: '已區分「程式算出的客觀盤勢」與「後續推論的性格詮釋」' },
  { id: 'c4', step: 2, text: '已確認四套核心錨點（人類圖類型權威、星座三軸、八字日主、紫微命宮）' },
  { id: 'c5', step: 3, text: '已標出四套的共識點，並先向當事人查證是否符合真實經驗' },
  { id: 'c6', step: 3, text: '已標出四套的分歧／張力點，改以開放式提問取代單一貼標籤' },
  { id: 'c7', step: 4, text: '已將解讀對齊當事人的具體問題與現實限制（預算、時間、資源）' },
  { id: 'c8', step: 4, text: '已產出至少一項 7 天內可自我觀察與驗證的行動實驗' },
  { id: 'c9', step: 5, text: '已檢視跨系統未來三年節奏與不同換年界線（正月初一／立春／國曆）' },
  { id: 'c10', step: 5, text: '已確認不作命定斷語，高風險議題已提醒回歸醫療／法律／財務／心理專業' },
];

// ---- 3. 本機個案管理（純本機儲存空間，資料絕不上傳）----
function getStore(store) {
  if (store) return store;
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
}

function safeParse(str) {
  try { return JSON.parse(str); } catch { return null; }
}

export function loadCompareCases(store) {
  const s = getStore(store);
  if (!s) return [];
  try {
    const raw = s.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = safeParse(raw);
    return Array.isArray(arr) ? arr.filter((x) => x && x.id && x.y && x.mo && x.d) : [];
  } catch {
    return [];
  }
}

function writeCases(list, store) {
  const s = getStore(store);
  if (!s) return false;
  try {
    s.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX_CASES)));
    return true;
  } catch {
    return false;
  }
}

export function saveCompareCase(entry, store) {
  const list = loadCompareCases(store);
  const id = entry.id || `cc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const item = {
    id,
    label: String(entry.label || '').trim().slice(0, 48) || `${entry.y}-${String(entry.mo).padStart(2, '0')}-${String(entry.d).padStart(2, '0')}`,
    y: Number(entry.y),
    mo: Number(entry.mo),
    d: Number(entry.d),
    h: Number(entry.h || 0),
    mi: Number(entry.mi || 0),
    gender: entry.gender === 'male' ? 'male' : 'female',
    cityZh: String(entry.cityZh || ''),
    name: String(entry.name || '').slice(0, 40),
    question: String(entry.question || '').slice(0, 500),
    questionCategory: String(entry.questionCategory || 'auto'),
    rules: entry.rules ? { ...entry.rules } : null,
    notes: String(entry.notes || '').slice(0, 4000),
    checklist: Array.isArray(entry.checklist) ? [...new Set(entry.checklist.map(String))] : [],
    tags: Array.isArray(entry.tags) ? entry.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 6) : [],
    savedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
  };
  const next = [item, ...list.filter((x) => x.id !== id)].slice(0, MAX_CASES);
  const ok = writeCases(next, store);
  return { ok, item, list: next };
}

export function deleteCompareCase(id, store) {
  const next = loadCompareCases(store).filter((x) => x.id !== id);
  writeCases(next, store);
  return next;
}

export function clearCompareCases(store) {
  writeCases([], store);
  return [];
}

export function exportCompareCasesText(store) {
  return JSON.stringify({
    format: 'swanky-compare-cases',
    version: 1,
    exportedAt: new Date().toISOString(),
    cases: loadCompareCases(store),
  }, null, 2);
}

export function importCompareCasesText(text, store) {
  const parsed = safeParse(String(text || ''));
  if (!parsed) return { ok: false, error: '備份檔內容無法讀取，請確認選擇的是本站匯出的個案備份檔。' };
  const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.cases) ? parsed.cases : null);
  if (!incoming) return { ok: false, error: '備份檔格式不符，找不到個案清單。' };
  const existing = loadCompareCases(store);
  const byId = new Map(existing.map((c) => [c.id, c]));
  let added = 0;
  for (const raw of incoming) {
    if (!raw || !raw.y || !raw.mo || !raw.d) continue;
    const id = String(raw.id || `cc_${raw.y}_${raw.mo}_${raw.d}_${added}`);
    if (!byId.has(id)) added += 1;
    byId.set(id, {
      id,
      label: String(raw.label || `${raw.y}-${raw.mo}-${raw.d}`).slice(0, 48),
      y: Number(raw.y), mo: Number(raw.mo), d: Number(raw.d),
      h: Number(raw.h || 0), mi: Number(raw.mi || 0),
      gender: raw.gender === 'male' ? 'male' : 'female',
      cityZh: String(raw.cityZh || ''),
      name: String(raw.name || '').slice(0, 40),
      question: String(raw.question || '').slice(0, 500),
      questionCategory: String(raw.questionCategory || 'auto'),
      rules: raw.rules || null,
      notes: String(raw.notes || '').slice(0, 4000),
      checklist: Array.isArray(raw.checklist) ? raw.checklist.map(String) : [],
      tags: Array.isArray(raw.tags) ? raw.tags.map(String).slice(0, 6) : [],
      savedAt: String(raw.savedAt || ''),
    });
  }
  const merged = [...byId.values()].slice(0, MAX_CASES);
  writeCases(merged, store);
  return { ok: true, count: merged.length, added };
}

// ---- 4. 結構化跨體系顧問報告純文字匯出（清楚區分計算事實、規則敏感度、主觀詮釋與責任邊界）----
export function buildCompareReportText(result, {
  analysis,
  dimensions,
  ruleDiff,
  notes = '',
  checklist = [],
  hidePersonal = false,
  today = new Date().toISOString().slice(0, 10),
} = {}) {
  const b = result.birth;
  const ta = result.timeAudit;
  const pad2 = (n) => String(n).padStart(2, '0');
  const lines = [];
  const hr = '════════════════════════════════════════════════════════════';

  lines.push(hr);
  lines.push(`跨體系自我探索與顧問分析報告${(!hidePersonal && b.name) ? ` — ${b.name}` : ''}`);
  lines.push(`產出日期：${today}｜來源：Swanky Studio（swanky.github.io/explore/compare/）`);
  lines.push('隱私聲明：所有計算、個案與筆記皆在裝置本機完成，未上傳任何伺服器。');
  lines.push(hr);
  lines.push('');

  lines.push('【一、計算事實與時間邊界（程式可重算驗證）】');
  if (hidePersonal) {
    lines.push(`出生資料：已隱去日期與稱呼（性別：${b.gender === 'female' ? '女' : '男'}）`);
  } else {
    lines.push(`出生資料：國曆 ${b.y}-${pad2(b.mo)}-${pad2(b.d)} ${pad2(b.h)}:${pad2(b.mi)}｜性別：${b.gender === 'female' ? '女' : '男'}｜城市：${b.city.zh}`);
  }
  if (ta) {
    lines.push(`歷史時區：${ta.tzId}（${ta.tzLabelZh}）｜UTC：${hidePersonal ? '已隱去' : ta.utcIso}`);
    lines.push(`排盤規則：${ta.summaryLine}`);
    lines.push(`太陽時參數：經度差 ${ta.lonCorrMin >= 0 ? '+' : ''}${ta.lonCorrMin} 分、均時差 ${ta.eotMin >= 0 ? '+' : ''}${ta.eotMin} 分、合計 ${ta.trueSolarCorrMin >= 0 ? '+' : ''}${ta.trueSolarCorrMin} 分（距時辰交界 ${ta.boundaryDistMin} 分）`);
    if (ta.notices.length) {
      lines.push('時間邊界提醒：');
      ta.notices.forEach((n) => lines.push(`  - ${n}`));
    }
  }
  lines.push('');

  if (ruleDiff) {
    lines.push('【二、不同排盤規則結果差異比對】');
    lines.push(`變體清單：${ruleDiff.variants.map((v) => v.label).join(' ｜ ')}`);
    if (!ruleDiff.anyChanged) {
      lines.push('結論：在此出生時間下，四種常見規則（通行標準／真太陽時／晚子時歸當日／夏令時回撥）產出的核心盤勢指標完全一致，對時間邊界敏感度低。');
    } else {
      lines.push(`結論：共 ${ruleDiff.changedCount} 項核心指標會隨規則切換而變動，解讀時應註明採用的規則或雙盤對照：`);
      ruleDiff.rows.filter((row) => row.changed).forEach((row) => {
        const vals = ruleDiff.variants.map((v, i) => `${v.label}=${row.values[i]}`).join('；');
        lines.push(`  * [${row.system}] ${row.label}：${vals}`);
      });
    }
    lines.push('');
  }

  if (analysis) {
    lines.push('【三、針對人生問題的四套系統分別解讀】');
    lines.push(`提問內容：${analysis.question || '（未填寫具體問題，採綜合觀察）'}`);
    lines.push(`對應主題：${analysis.categoryLabel}（${analysis.categoryReason}）`);
    lines.push('');
    for (const rd of analysis.readings) {
      lines.push(`▸ ${rd.name}｜計算指標：${rd.indicator}`);
      lines.push(`  解讀觀察：${rd.interpretation}`);
      lines.push(`  排盤依據：${rd.basis}`);
    }
    lines.push('');
    lines.push('【四、跨體系共識、矛盾與綜合觀察（主觀詮釋與檢驗假設）】');
    lines.push('■ 共識線索：');
    if (analysis.consensus.length) {
      analysis.consensus.forEach((c) => lines.push(`  - ${c.title}：${c.summary}`));
    } else {
      lines.push('  - 各系統在本題偏重不同面向，無單一壓倒性共識，建議以具體情境檢視。');
    }
    lines.push('■ 矛盾與張力：');
    if (analysis.tensions.length) {
      analysis.tensions.forEach((t) => lines.push(`  - ${t.title}：${t.summary}`));
    } else {
      lines.push('  - 目前四個核心面向未出現 2 對 2 的顯著對立，但各系統細節仍各有側重。');
    }
    lines.push('■ 綜合觀察：');
    lines.push(`  ${analysis.synthesis}`);
    lines.push('■ 7 天現實驗證檢查點：');
    analysis.verificationSteps.forEach((st, i) => lines.push(`  ${i + 1}. ${st}`));
    lines.push('');
  }

  if (dimensions && dimensions.length) {
    lines.push('【五、四大結構面向完整對照】');
    for (const d of dimensions) {
      lines.push(`▸ ${d.title}（${d.poles.a} ↔ ${d.poles.b}）→ ${d.verdict.label}`);
      for (const row of d.rows) {
        lines.push(`    ${row.name}：${row.pole ? d.poles[row.pole] : '沒有明顯傾向'}（${row.value}）— ${row.basis}`);
      }
    }
    lines.push('');
  }

  const doneSet = new Set(checklist || []);
  lines.push(`【六、顧問檢核進度（${doneSet.size}／${CHECKLIST_ITEMS.length}）與會談筆記】`);
  for (const item of CHECKLIST_ITEMS) {
    lines.push(`  [${doneSet.has(item.id) ? 'x' : ' '}] (Step ${item.step}) ${item.text}`);
  }
  lines.push('');
  lines.push('顧問／個人筆記：');
  lines.push(notes && notes.trim() ? notes.trim() : '（尚未填寫筆記）');
  lines.push('');

  lines.push('【七、工具定位與責任邊界】');
  lines.push('1. 本報告清楚區分「計算事實（可由公開星曆與曆法演算法重算驗證）」與「傾向詮釋（供自我觀察與對話的假設）」。');
  lines.push('2. 任何象徵系統皆不預測命運、不保證結果，也不取代醫療、法律、財務投資或心理諮商等專業判斷。');
  if (analysis && analysis.boundaryNotice && analysis.boundaryNotice.alerts.length) {
    analysis.boundaryNotice.alerts.forEach((al) => lines.push(`3. 特別提醒（${al.label}）：${al.text}`));
  }
  lines.push(hr);
  void SYSTEMS;
  return lines.join('\n') + '\n';
}
