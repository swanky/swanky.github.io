// compare-ui.js — 四套地圖跨體系問題分析、專業時間規則差異比較與顧問模式工作台。
// 計算邏輯全在純函式模組（compare-core.js / compare-consultant.js / core-time-rules.js），本檔只負責表單、狀態與渲染。
import {
  computeAll, compareDimensions, keyFacts, compareBriefData,
  analyzeQuestion, compareAllRuleVariants, QUESTION_DOMAINS,
  DEFAULT_COMPARE_RULES, normalizeCompareRules, SYSTEMS,
} from './compare-core.js';
import {
  CONSULTANT_STEPS, CHECKLIST_ITEMS,
  loadCompareCases, saveCompareCase, deleteCompareCase, clearCompareCases,
  exportCompareCasesText, importCompareCasesText, buildCompareReportText,
} from './compare-consultant.js';
import { SCHOOL_PRESETS } from '../ziwei/ziwei-rules.js';
import { mountAiBrief, todayStr } from '../core/core-ai-brief.js';
import { saveBirth } from '../core/core-birth-handoff.js';
import { CITIES } from '../core/core-cities.js';
import { fillBirthSelects, fillSelect } from '../core/core-form.js';
import { prefillBirth } from '../core/core-prefill.js';
import { $, setHTML, setText, show, on, gtag, esc } from '../core/core-dom.js';

const TOOL_LINK = { hd: '/human-design/', astro: '/astrology/', bazi: '/bazi/', ziwei: '/ziwei/' };
const PREF_KEY = 'swk:compare-prefs:v1';

let state = {
  result: null,
  analysis: null,
  ruleDiff: null,
  question: '',
  questionCategory: 'auto',
  rules: { ...DEFAULT_COMPARE_RULES },
  mode: 'explore',       // 'explore' | 'pro' | 'consultant'
  drawer: null,          // null | 'cases' | 'export'
  briefDepth: 'standard', // 'standard' | 'pro' | 'consultant'
  checklist: [],
  notes: '',
  activeCaseId: null,
};
let brief = null;

function base() {
  const el = document.querySelector('link[rel="canonical"]');
  return el ? new URL(el.href).pathname.replace(/\/explore\/compare\/?$/, '') : '';
}

function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
    if (!raw) return;
    if (['explore', 'pro', 'consultant'].includes(raw.mode)) state.mode = raw.mode;
    if (['standard', 'pro', 'consultant'].includes(raw.briefDepth)) state.briefDepth = raw.briefDepth;
  } catch { /* 忽略 */ }
}

function savePrefs() {
  try { localStorage.setItem(PREF_KEY, JSON.stringify({ mode: state.mode, briefDepth: state.briefDepth })); } catch { /* 忽略 */ }
}

function collectRulesFromForm() {
  const manEl = $('cmp-manual-offset');
  const manVal = manEl && manEl.value !== '' ? Number(manEl.value) : null;
  return normalizeCompareRules({
    dstPolicy: $('cmp-dst-policy') ? $('cmp-dst-policy').value : 'wall',
    trueSolar: $('cmp-true-solar') ? $('cmp-true-solar').checked : false,
    dayBoundary: $('cmp-day-boundary') ? $('cmp-day-boundary').value : 'zi23',
    ziweiPreset: $('cmp-ziwei-preset') ? $('cmp-ziwei-preset').value : 'standard',
    houseSystem: $('cmp-house-system') ? $('cmp-house-system').value : 'whole',
    manualOffsetMin: manVal,
  });
}

function syncRulesToForm(rules) {
  if ($('cmp-dst-policy')) $('cmp-dst-policy').value = rules.dstPolicy;
  if ($('cmp-true-solar')) $('cmp-true-solar').checked = !!rules.trueSolar;
  if ($('cmp-day-boundary')) $('cmp-day-boundary').value = rules.dayBoundary;
  if ($('cmp-ziwei-preset')) $('cmp-ziwei-preset').value = rules.ziweiPreset;
  if ($('cmp-house-system')) $('cmp-house-system').value = rules.houseSystem;
  if ($('cmp-manual-offset')) $('cmp-manual-offset').value = rules.manualOffsetMin == null ? '' : String(rules.manualOffsetMin);
}

function collectBirth() {
  const city = CITIES[+$('cmp-city').value];
  const g = document.querySelector('input[name="cmp-gender"]:checked');
  const n = new Date();
  return {
    y: +$('cmp-y').value, mo: +$('cmp-mo').value, d: +$('cmp-d').value,
    h: +$('cmp-h').value, mi: +$('cmp-mi').value,
    city, gender: g ? g.value : '',
    name: $('cmp-name') ? $('cmp-name').value.trim() : '',
    refDate: `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}`,
    rules: state.rules,
  };
}

function fail(msg) { setText('cmp-error', msg); show('cmp-error', true); }

function recompute(birth, { computeDiff = true } = {}) {
  state.result = computeAll({ ...birth, rules: state.rules });
  state.analysis = analyzeQuestion(state.result, { question: state.question, category: state.questionCategory });
  state.ruleDiff = computeDiff ? compareAllRuleVariants(state.result.birth) : state.ruleDiff;
}

function doCompute() {
  show('cmp-error', false);
  state.rules = collectRulesFromForm();
  if ($('cmp-init-question')) state.question = $('cmp-init-question').value.trim();
  const b = collectBirth();
  if (!b.gender) return fail('請選擇性別：八字大運與紫微大限的方向依性別而不同。');
  if (!b.city || b.city.lat == null) return fail('請選擇出生城市：星座上升、宮位與歷史時區需要出生地座標。');
  try {
    recompute(b, { computeDiff: true });
  } catch (e) {
    console.error(e);
    return fail((e && (e.messageZh || e.message)) || '排盤失敗，請確認出生資料後再試一次。');
  }
  renderAll();
  syncQuestionIntoBrief();
  gtag('event', 'compare_compute', { mode: state.mode, has_question: !!state.question, true_solar: state.rules.trueSolar });
  const res = $('cmp-result');
  if (res && res.scrollIntoView) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---- 各區塊渲染 ----
function renderWorkbenchBar() {
  const casesCount = loadCompareCases().length;
  const desc = {
    explore: '一般探索模式：聚焦你的人生問題、四套系統分別解讀、共識與矛盾，以及分層 AI 提問。',
    pro: '專業規則比對模式：完整公開歷史時區、夏令時間、真太陽時與換日規則，並即時對照四種規則的盤面差異。',
    consultant: '顧問模式：開啟五步結構化解盤教學、10 項檢核清單、本機個案管理、會談筆記與完整純文字／列印報告。',
  }[state.mode];

  setHTML('cmp-workbench-bar', `
    <div class="cmp-bar">
      <div class="cmp-bar__modes" role="group" aria-label="工作模式切換">
        <button type="button" data-mode="explore" aria-pressed="${state.mode === 'explore'}">一般探索</button>
        <button type="button" data-mode="pro" aria-pressed="${state.mode === 'pro'}">專業規則比對</button>
        <button type="button" data-mode="consultant" aria-pressed="${state.mode === 'consultant'}">顧問模式</button>
      </div>
      <div class="cmp-bar__actions">
        <button type="button" data-drawer="cases" aria-expanded="${state.drawer === 'cases'}"><i class="bi bi-journal-bookmark" aria-hidden="true"></i> 本機個案${casesCount ? `（${casesCount}）` : ''}</button>
        <button type="button" data-drawer="export" aria-expanded="${state.drawer === 'export'}"><i class="bi bi-download" aria-hidden="true"></i> 匯出與列印</button>
      </div>
    </div>
    <p class="cmp-bar__desc">${esc(desc)}</p>`);
}

function renderDrawer() {
  const el = $('cmp-drawer');
  if (!el) return;
  if (!state.drawer || !state.result) { el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  const b = state.result.birth;

  if (state.drawer === 'cases') {
    const cases = loadCompareCases();
    const defLabel = b.name || `${b.y}-${String(b.mo).padStart(2, '0')}-${String(b.d).padStart(2, '0')} ${b.gender === 'male' ? '男' : '女'}`;
    const listHtml = cases.length
      ? `<ul class="cmp-cb-list">${cases.map((c) => `<li><button type="button" class="cmp-cb-load" data-load-case="${esc(c.id)}"><b>${esc(c.label)}</b><span>${c.y}-${String(c.mo).padStart(2, '0')}-${String(c.d).padStart(2, '0')} ${String(c.h).padStart(2, '0')}:${String(c.mi).padStart(2, '0')}・${c.gender === 'male' ? '男' : '女'}${c.cityZh ? `・${esc(c.cityZh)}` : ''}・檢核 ${(c.checklist || []).length}/${CHECKLIST_ITEMS.length}</span>${c.question ? `<small>問題：${esc(c.question.slice(0, 48))}</small>` : ''}</button><button type="button" class="cmp-btn is-danger" data-del-case="${esc(c.id)}">刪除</button></li>`).join('')}</ul>`
      : '<p class="cmp-sub">目前還沒有本機個案。把這次排盤、問題、規則與筆記存下來，之後就能一鍵打開比對。</p>';

    el.innerHTML = `
      <div class="cmp-dhead">
        <div><h3>本機個案管理（${cases.length} 筆）</h3><p>個案資料、問題與筆記全部儲存在你這台裝置的本機空間，絕不上傳到伺服器。</p></div>
        <button type="button" class="cmp-btn" data-close-drawer>關閉</button>
      </div>
      <div class="cmp-cb-form">
        <input type="text" id="cmp-case-label" value="${esc(defLabel)}" placeholder="個案名稱（例：職涯轉折評估）" maxlength="48">
        <input type="text" id="cmp-case-tags" placeholder="標籤（選填，以逗號分隔，例：轉職,合夥）" maxlength="60">
        <button type="button" class="cmp-btn is-primary" data-save-case>存入本機個案</button>
      </div>
      ${listHtml}
      <div class="cmp-cb-foot">
        <button type="button" class="cmp-btn" data-export-cases>下載個案完整備份</button>
        <label class="cmp-btn"><span>匯入個案備份</span><input type="file" id="cmp-case-import" accept=".txt,.json,text/plain,application/json" hidden></label>
        ${cases.length ? '<button type="button" class="cmp-btn is-danger" data-clear-cases>清空全部本機個案</button>' : ''}
      </div>
      <p class="cmp-msg" id="cmp-case-msg" aria-live="polite"></p>`;
  } else if (state.drawer === 'export') {
    el.innerHTML = `
      <div class="cmp-dhead">
        <div><h3>匯出跨體系顧問報告與列印</h3><p>完整區分「計算事實」「多規則差異」「四套分論與共識矛盾」「檢核筆記」與「責任邊界」，全部在你的裝置本機產出。</p></div>
        <button type="button" class="cmp-btn" data-close-drawer>關閉</button>
      </div>
      <label class="tool-check" style="margin-bottom:14px;"><input type="checkbox" id="cmp-export-hide"> 匯出報告時隱去出生日期與稱呼</label>
      <div class="cmp-cb-foot">
        <button type="button" class="cmp-btn is-primary" data-export="text"><i class="bi bi-file-earmark-text" aria-hidden="true"></i> 下載完整文字報告</button>
        <button type="button" class="cmp-btn" data-export="copy"><i class="bi bi-clipboard" aria-hidden="true"></i> 複製完整報告文字</button>
        <button type="button" class="cmp-btn" data-export="print"><i class="bi bi-printer" aria-hidden="true"></i> 列印整頁分析報告</button>
      </div>
      <p class="cmp-msg" id="cmp-export-msg" aria-live="polite"></p>`;
  }
}

function renderTimeStrip() {
  const ta = state.result.timeAudit;
  const rd = state.ruleDiff;
  const diffBadge = rd
    ? (rd.anyChanged
      ? `<span class="cmp-diff-pill is-changed">時間敏感：${rd.changedCount} 項指標會隨規則變動</span>`
      : '<span class="cmp-diff-pill is-same">時間穩定：四種規則核心指標一致</span>')
    : '';
  const noticeHtml = ta.notices.length
    ? `<div class="cmp-tstrip__notices"><ul>${ta.notices.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>`
    : '';
  setHTML('cmp-time-strip', `
    <div class="cmp-tstrip">
      <div><span class="cmp-tstrip__badge">計算基準</span> ${esc(ta.summaryLine)}</div>
      <div>${diffBadge}${state.mode === 'explore' ? ' <button type="button" class="cmp-qchip" data-mode="pro">查看規則差異 →</button>' : ''}</div>
      ${noticeHtml}
    </div>`);

  // 保留原 #cmp-dst 提醒相容性（若有夏令時或台灣歷史 JST 則同步顯示簡要提示）
  show('cmp-dst', false);
}

function renderCards() {
  const facts = keyFacts(state.result);
  const root = base();
  setHTML('cmp-cards', SYSTEMS.map((s) => `
    <div class="cmp-card">
      <h4>${esc(s.name)}</h4>
      <dl>${facts[s.id].map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      <a href="${root}${TOOL_LINK[s.id]}" data-carry-tool="${s.id}">看完整${esc(s.name)}命盤 →</a>
    </div>`).join(''));
}

function renderQuestionPanel() {
  const qa = state.analysis;
  const domainChips = QUESTION_DOMAINS.map((d) =>
    `<button type="button" class="cmp-qchip" data-pick-domain="${d.id}" aria-pressed="${qa.category === d.id}">${esc(d.label)}</button>`
  ).join('');

  const riskHtml = qa.boundaryNotice.alerts.length
    ? `<div class="cmp-risk-box" role="note"><b><i class="bi bi-shield-exclamation" aria-hidden="true"></i> 責任邊界特別提醒</b><ul>${qa.boundaryNotice.alerts.map((a) => `<li><strong>${esc(a.label)}：</strong>${esc(a.text)}</li>`).join('')}</ul></div>`
    : '';

  const readingsHtml = qa.readings.map((rd) => `
    <article class="cmp-qcard">
      <div class="cmp-qcard__sys">${esc(rd.name)}</div>
      <div class="cmp-qcard__ind">${esc(rd.indicator)}</div>
      <p>${esc(rd.interpretation)}</p>
      <div class="cmp-qcard__basis">依據：${esc(rd.basis)}</div>
    </article>`).join('');

  const consHtml = qa.consensus.length
    ? qa.consensus.map((c) => `<li><b>${esc(c.title)}：</b>${esc(c.summary)}</li>`).join('')
    : '<li>目前四大結構面向無單邊壓倒性共識，代表你的彈性高、不同策略都能發揮，建議以具體目標定調。</li>';
  const tensHtml = qa.tensions.length
    ? qa.tensions.map((t) => `<li><b>${esc(t.title)}：</b>${esc(t.summary)}</li>`).join('')
    : '<li>四套系統在主要面向上沒有明顯 2 對 2 衝突，仍可對照上方各系統細部指標找盲點。</li>';

  setHTML('cmp-question-body', `
    <div class="cmp-qbox">
      <div class="cmp-qbox__row">
        <div>
          <label for="cmp-live-question">輸入一個你想釐清的人生問題（切換問題即時重算四套對照，不必重填生日）</label>
          <textarea id="cmp-live-question" maxlength="500" placeholder="例如：收到薪水更高但要常出差的新職位，以我的節奏該接嗎？">${esc(state.question)}</textarea>
        </div>
        <button type="button" class="cmp-btn is-primary" id="cmp-run-question">套用問題分析</button>
      </div>
      <div class="cmp-qchips" role="group" aria-label="切換分析主題">${domainChips}</div>
      <p class="cmp-qbox__meta">目前解讀主題：<b>${esc(qa.categoryLabel)}</b>（${esc(qa.categoryReason)}）</p>
    </div>
    ${riskHtml}
    <div class="cmp-qgrid">${readingsHtml}</div>
    <div class="cmp-ct-grid">
      <div class="cmp-ct-box is-agree">
        <h4><i class="bi bi-check2-circle" aria-hidden="true"></i> 四套共識線索</h4>
        <ul>${consHtml}</ul>
      </div>
      <div class="cmp-ct-box is-tension">
        <h4><i class="bi bi-arrows-angle-contract" aria-hidden="true"></i> 矛盾與張力點（值得拿來自問）</h4>
        <ul>${tensHtml}</ul>
      </div>
    </div>
    <div class="cmp-synth">
      <h4>綜合觀察與 7 天現實驗證</h4>
      <p>${esc(qa.synthesis)}</p>
      <ol>${qa.verificationSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <p class="cmp-boundary-foot">${esc(qa.boundaryNotice.standard)}</p>
    </div>`);
}

function renderDimensions() {
  const dims = compareDimensions(state.result);
  setHTML('cmp-dims', `<div class="cmp-dims-grid">${dims.map((d) => {
    const v = d.verdict;
    return `
      <div class="cmp-dim">
        <div class="cmp-dim-head"><b>${esc(d.title)}</b><span class="cmp-poles">${esc(d.poles.a)} ↔ ${esc(d.poles.b)}</span><span class="cmp-verdict is-${v.kind}">${esc(v.label)}</span></div>
        <p class="cmp-dim-hint">${esc(d.hint)}</p>
        <ul class="cmp-rows">${d.rows.map((r) => `
          <li><span class="cmp-sys">${esc(r.name)}</span><span class="cmp-pole${r.pole ? '' : ' is-none'}">${r.pole ? esc(d.poles[r.pole]) : '沒有明顯傾向'}</span><span class="cmp-basis">${esc(r.basis)}</span></li>`).join('')}
        </ul>
      </div>`;
  }).join('')}</div>`);
}

function renderRulesPanel() {
  const panel = $('cmp-rules-panel');
  if (!panel) return;
  const visible = state.mode === 'pro' || state.mode === 'consultant';
  panel.hidden = !visible;
  if (!visible) return;

  const ta = state.result.timeAudit;
  const rd = state.ruleDiff;
  const r = state.rules;
  const presetOpts = Object.values(SCHOOL_PRESETS).map((p) => `<option value="${p.id}"${r.ziweiPreset === p.id ? ' selected' : ''}>${esc(p.name)}</option>`).join('');

  const diffRows = rd ? rd.rows.map((row) => `
    <tr class="${row.changed ? 'is-diff' : ''}">
      <th>${esc(row.system)}</th>
      <td>${esc(row.label)} ${row.changed ? '<span class="cmp-diff-pill is-changed">有差異</span>' : ''}</td>
      ${row.values.map((v) => `<td>${esc(v)}</td>`).join('')}
    </tr>`).join('') : '';

  setHTML('cmp-rules-body', `
    <div class="cmp-audit-grid">
      <div class="cmp-audit-kv"><span>歷史時區（IANA）</span><b>${esc(ta.tzId)}（${esc(ta.tzLabelZh)}）</b></div>
      <div class="cmp-audit-kv"><span>換算 UTC 時刻</span><b>${esc(ta.utcIso)}</b></div>
      <div class="cmp-audit-kv"><span>經度差／均時差</span><b>${ta.lonCorrMin >= 0 ? '+' : ''}${ta.lonCorrMin} 分 ／ ${ta.eotMin >= 0 ? '+' : ''}${ta.eotMin} 分</b></div>
      <div class="cmp-audit-kv"><span>真太陽時參考時刻</span><b>${esc(ta.trueSolarStr)}</b></div>
      <div class="cmp-audit-kv"><span>東方排盤採用時刻</span><b>${esc(ta.easternClockStr)}</b></div>
      <div class="cmp-audit-kv"><span>距最近時辰交界</span><b>${ta.boundaryDistMin} 分鐘${ta.boundaryDistMin <= 15 ? '（邊界敏感）' : ''}</b></div>
    </div>

    <div class="cmp-live-rules">
      <h4>即時切換排盤規則（修改後四套系統立刻重算）</h4>
      <div class="cmp-rules-grid">
        <label class="cmp-rule-f"><span>夏令時間處理</span><select data-live-rule="dstPolicy"><option value="wall"${r.dstPolicy === 'wall' ? ' selected' : ''}>維持當時鐘錶時間（通行）</option><option value="standard"${r.dstPolicy === 'standard' ? ' selected' : ''}>夏令時撥回標準時間（-1 小時）</option></select></label>
        <label class="cmp-rule-f"><span>真太陽時校正</span><select data-live-rule="trueSolar"><option value="0"${!r.trueSolar ? ' selected' : ''}>關閉（標準鐘錶時）</option><option value="1"${r.trueSolar ? ' selected' : ''}>開啟（經度差＋均時差）</option></select></label>
        <label class="cmp-rule-f"><span>子時換日規則</span><select data-live-rule="dayBoundary"><option value="zi23"${r.dayBoundary === 'zi23' ? ' selected' : ''}>23:00 換日（通行）</option><option value="late-zi"${r.dayBoundary === 'late-zi' ? ' selected' : ''}>晚子時歸當日（23:00–23:59 不換日）</option></select></label>
        <label class="cmp-rule-f"><span>紫微流派</span><select data-live-rule="ziweiPreset">${presetOpts}</select></label>
        <label class="cmp-rule-f"><span>星座宮位制</span><select data-live-rule="houseSystem"><option value="whole"${r.houseSystem === 'whole' ? ' selected' : ''}>整宮制（預設）</option><option value="placidus"${r.houseSystem === 'placidus' ? ' selected' : ''}>普拉西度分宮</option></select></label>
      </div>
    </div>

    <h4 style="margin:0 0 8px; font-size:1rem; color:var(--cmp-ink);">四種常見規則變體結果差異對照</h4>
    <p class="cmp-sub" style="margin-bottom:10px;">${rd && rd.anyChanged ? `這個出生時刻共有 <b>${rd.changedCount}</b> 項核心指標會因時間規則不同而改變（已以黃底標出）。` : '這個出生時刻不在夏令時、晚子時或時辰交界處，四種規則產出的核心指標完全一致。'}</p>
    <div class="cmp-tscroll">
      <table class="cmp-difftab">
        <thead><tr><th>系統</th><th>核對指標</th>${rd.variants.map((v) => `<th title="${esc(v.desc)}">${esc(v.label)}</th>`).join('')}</tr></thead>
        <tbody>${diffRows}</tbody>
      </table>
    </div>`);
}

function renderConsultantPanel() {
  const panel = $('cmp-consultant-panel');
  if (!panel) return;
  const visible = state.mode === 'consultant';
  panel.hidden = !visible;
  if (!visible) return;

  const doneSet = new Set(state.checklist);
  const pct = Math.round((doneSet.size / CHECKLIST_ITEMS.length) * 100);

  const stepsHtml = CONSULTANT_STEPS.map((st) => `
    <li>
      <div class="cmp-steps__h"><span class="cmp-steps__n">${st.step}</span><b>${esc(st.title)}</b></div>
      <p>${esc(st.goal)}</p>
      <small>執行動作：${esc(st.action)}</small>
    </li>`).join('');

  const checksHtml = CHECKLIST_ITEMS.map((item) => {
    const on = doneSet.has(item.id);
    return `<li><label class="${on ? 'is-done' : ''}"><input type="checkbox" data-check-item="${item.id}"${on ? ' checked' : ''}><span><b>Step ${item.step}</b>・${esc(item.text)}</span></label></li>`;
  }).join('');

  setHTML('cmp-consultant-body', `
    <div class="cmp-cons-grid">
      <div>
        <h4 style="margin:0 0 10px; font-size:1rem; color:var(--cmp-gold-deep);">五步跨體系解盤教學</h4>
        <ol class="cmp-steps">${stepsHtml}</ol>
      </div>
      <div>
        <div class="cmp-check-head">
          <h4 style="margin:0; font-size:1rem; color:var(--cmp-gold-deep);">解盤品質與邊界檢核清單</h4>
          <span class="cmp-tag is-consult">${doneSet.size} ／ ${CHECKLIST_ITEMS.length} 項（${pct}%）</span>
        </div>
        <div class="cmp-progress" aria-hidden="true"><i style="width:${pct}%"></i></div>
        <ul class="cmp-checklist">${checksHtml}</ul>

        <div class="cmp-notes-box">
          <label for="cmp-consultant-notes" style="display:block;font-weight:700;font-size:.94rem;margin-bottom:6px;color:var(--cmp-ink);">顧問會談／自我觀察筆記（可隨個案存在本機並匯入報告）</label>
          <textarea id="cmp-consultant-notes" maxlength="4000" placeholder="記錄當事人核對過的生活印證、矛盾點討論結果、以及約定好的 7 天小實驗…">${esc(state.notes)}</textarea>
          <div class="cmp-notes-actions">
            <button type="button" class="cmp-btn is-primary" data-drawer="cases">儲存到本機個案</button>
            <button type="button" class="cmp-btn" data-export="text">下載完整文字報告</button>
            <button type="button" class="cmp-btn" data-export="print">列印整頁報告</button>
          </div>
        </div>
      </div>
    </div>`);
}

function renderAiDepthBar() {
  setHTML('cmp-ai-depths', `
    <div class="cmp-ai-depths" role="group" aria-label="AI 提問分析深度">
      <button type="button" data-ai-depth="standard" aria-pressed="${state.briefDepth === 'standard'}"><b>一般白話整合</b><small>四套命盤重點＋未來三年＋清楚分開事實與推論</small></button>
      <button type="button" data-ai-depth="pro" aria-pressed="${state.briefDepth === 'pro'}"><b>專業事實與詮釋分層</b><small>附上時間規則、四組變體差異與針對提問的共識矛盾</small></button>
      <button type="button" data-ai-depth="consultant" aria-pressed="${state.briefDepth === 'consultant'}"><b>顧問會談準備</b><small>併入顧問檢核進度與筆記，產出 1 對 1 對話提綱</small></button>
    </div>`);
}

function syncQuestionIntoBrief() {
  const sayEl = $('compare-brief-say');
  if (sayEl && state.question && !sayEl.value.trim()) {
    sayEl.value = state.question;
    sayEl.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

function renderAll() {
  if (!state.result) return;
  renderWorkbenchBar();
  renderDrawer();
  renderTimeStrip();
  renderCards();
  renderQuestionPanel();
  renderDimensions();
  renderRulesPanel();
  renderConsultantPanel();
  renderAiDepthBar();
  show('cmp-result', true);

  if (!brief) {
    brief = mountAiBrief($('cmp-brief-mount'), {
      gaTool: 'compare',
      system: '四套系統',
      intro: '會把四套客觀計算事實、時間規則邊界、你輸入的問題與未來三年變化一起整理好，並請 AI 分開寫出計算依據與主觀推論。',
      topics: ['cross', 'self', 'love', 'career', 'money', 'health', 'people', 'years'],
      getData: ({ hidePersonal, today }) => (state.result ? compareBriefData(state.result, {
        hidePersonal,
        today,
        depth: state.briefDepth,
        question: state.question,
        questionCategory: state.questionCategory,
        ruleDiff: state.ruleDiff,
        consultantNotes: state.notes,
        checklistDone: state.checklist,
      }) : null),
      getAge: () => {
        if (!state.result) return null;
        const n = new Date(); const b = state.result.birth;
        return n.getFullYear() - b.y - ((n.getMonth() + 1 < b.mo || (n.getMonth() + 1 === b.mo && n.getDate() < b.d)) ? 1 : 0);
      },
      getKey: () => (state.result ? [state.result.birth.y, state.result.birth.mo, state.result.birth.d, state.result.birth.gender].join('-') : ''),
    });
  } else {
    brief.refresh();
  }
}

// ---- 匯出實作 ----
function triggerTextDownload(content, filename) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function handleExport(kind) {
  if (!state.result) return;
  const hidePersonal = !!($('cmp-export-hide') && $('cmp-export-hide').checked);
  const msg = (t) => { const el = $('cmp-export-msg'); if (el) el.textContent = t; };
  const dateTag = todayStr();

  if (kind === 'print') {
    state.drawer = null;
    renderDrawer();
    setTimeout(() => window.print(), 80);
    return;
  }

  const reportText = buildCompareReportText(state.result, {
    analysis: state.analysis,
    dimensions: compareDimensions(state.result),
    ruleDiff: state.ruleDiff,
    notes: state.notes,
    checklist: state.checklist,
    hidePersonal,
    today: dateTag,
  });

  if (kind === 'text') {
    triggerTextDownload(reportText, `跨體系分析報告-${dateTag}.txt`);
    msg('已下載完整跨體系文字報告。');
  } else if (kind === 'copy') {
    navigator.clipboard.writeText(reportText).then(
      () => msg('已複製完整報告文字到剪貼簿。'),
      () => msg('無法存取剪貼簿，請改按「下載完整文字報告」。'),
    );
  }
  gtag('event', 'compare_export', { kind });
}

function loadCaseIntoForm(c) {
  if ($('cmp-y')) $('cmp-y').value = String(c.y);
  if ($('cmp-mo')) $('cmp-mo').value = String(c.mo);
  if ($('cmp-d')) $('cmp-d').value = String(c.d);
  if ($('cmp-h')) $('cmp-h').value = String(c.h);
  if ($('cmp-mi')) $('cmp-mi').value = String(c.mi);
  const gEl = document.querySelector(`input[name="cmp-gender"][value="${c.gender}"]`);
  if (gEl) gEl.checked = true;
  if (c.cityZh && $('cmp-city')) {
    const idx = CITIES.findIndex((x) => x.zh === c.cityZh);
    if (idx >= 0) $('cmp-city').value = String(idx);
  }
  if ($('cmp-name')) $('cmp-name').value = c.name || '';
  state.question = c.question || '';
  state.questionCategory = c.questionCategory || 'auto';
  if ($('cmp-init-question')) $('cmp-init-question').value = state.question;
  state.rules = normalizeCompareRules(c.rules || DEFAULT_COMPARE_RULES);
  syncRulesToForm(state.rules);
  state.notes = c.notes || '';
  state.checklist = Array.isArray(c.checklist) ? [...c.checklist] : [];
  state.activeCaseId = c.id;
  state.drawer = null;
  doCompute();
}

function bindEvents() {
  // 表單上的範例問題快選
  document.addEventListener('click', (ev) => {
    const sampleBtn = ev.target.closest('[data-init-sample]');
    if (sampleBtn) {
      const id = sampleBtn.getAttribute('data-init-sample');
      const dom = QUESTION_DOMAINS.find((d) => d.id === id);
      if (dom && $('cmp-init-question')) {
        $('cmp-init-question').value = dom.sample;
        state.question = dom.sample;
        state.questionCategory = dom.id;
      }
    }
  });

  const res = $('cmp-result');
  if (!res) return;

  res.addEventListener('click', (ev) => {
    const t = ev.target;

    const modeBtn = t.closest('[data-mode]');
    if (modeBtn) {
      state.mode = modeBtn.getAttribute('data-mode');
      if (state.mode === 'pro' && state.briefDepth === 'standard') state.briefDepth = 'pro';
      if (state.mode === 'consultant') state.briefDepth = 'consultant';
      savePrefs();
      renderWorkbenchBar();
      renderTimeStrip();
      renderRulesPanel();
      renderConsultantPanel();
      renderAiDepthBar();
      if (brief) brief.refresh();
      gtag('event', 'compare_mode', { mode: state.mode });
      return;
    }

    const drBtn = t.closest('[data-drawer]');
    if (drBtn) {
      const k = drBtn.getAttribute('data-drawer');
      state.drawer = state.drawer === k ? null : k;
      renderWorkbenchBar();
      renderDrawer();
      return;
    }
    if (t.closest('[data-close-drawer]')) {
      state.drawer = null;
      renderWorkbenchBar();
      renderDrawer();
      return;
    }

    // 帶入出生資料到各單獨工具頁
    const carryLink = t.closest('[data-carry-tool]');
    if (carryLink && state.result) {
      const b = state.result.birth;
      saveBirth({
        year: b.y, month: b.mo, day: b.d, hour: b.h, minute: b.mi,
        place: b.city.zh, name: b.name || '', from: 'explore',
      });
      return;
    }

    // 結果頁內切換問題或主題
    if (t.closest('#cmp-run-question') && state.result) {
      const box = $('cmp-live-question');
      state.question = box ? box.value.trim() : '';
      state.questionCategory = 'auto';
      state.analysis = analyzeQuestion(state.result, { question: state.question, category: 'auto' });
      renderQuestionPanel();
      syncQuestionIntoBrief();
      if (brief) brief.refresh();
      return;
    }
    const domBtn = t.closest('[data-pick-domain]');
    if (domBtn && state.result) {
      const id = domBtn.getAttribute('data-pick-domain');
      const box = $('cmp-live-question');
      if (box) state.question = box.value.trim();
      state.questionCategory = id;
      state.analysis = analyzeQuestion(state.result, { question: state.question, category: id });
      renderQuestionPanel();
      if (brief) brief.refresh();
      return;
    }

    // AI 深度切換
    const aiBtn = t.closest('[data-ai-depth]');
    if (aiBtn) {
      state.briefDepth = aiBtn.getAttribute('data-ai-depth');
      savePrefs();
      renderAiDepthBar();
      if (brief) brief.refresh();
      return;
    }

    // 匯出按鈕
    const expBtn = t.closest('[data-export]');
    if (expBtn) { handleExport(expBtn.getAttribute('data-export')); return; }

    // 本機個案操作
    if (t.closest('[data-save-case]') && state.result) {
      const b = state.result.birth;
      const label = $('cmp-case-label') ? $('cmp-case-label').value.trim() : '';
      const tagsRaw = $('cmp-case-tags') ? $('cmp-case-tags').value.trim() : '';
      const tags = tagsRaw ? tagsRaw.split(/[,，\s]+/).filter(Boolean) : [];
      const saved = saveCompareCase({
        id: state.activeCaseId || undefined,
        label, tags,
        y: b.y, mo: b.mo, d: b.d, h: b.h, mi: b.mi,
        gender: b.gender, cityZh: b.city.zh, name: b.name,
        question: state.question, questionCategory: state.questionCategory,
        rules: state.rules, notes: state.notes, checklist: state.checklist,
      });
      if (saved.ok) state.activeCaseId = saved.item.id;
      renderWorkbenchBar();
      renderDrawer();
      const m = $('cmp-case-msg');
      if (m) m.textContent = saved.ok ? `已將「${saved.item.label}」存入本機個案簿。` : '無法寫入瀏覽器本機儲存空間。';
      return;
    }
    const loadBtn = t.closest('[data-load-case]');
    if (loadBtn) {
      const id = loadBtn.getAttribute('data-load-case');
      const found = loadCompareCases().find((x) => x.id === id);
      if (found) loadCaseIntoForm(found);
      return;
    }
    const delBtn = t.closest('[data-del-case]');
    if (delBtn) {
      const id = delBtn.getAttribute('data-del-case');
      deleteCompareCase(id);
      if (state.activeCaseId === id) state.activeCaseId = null;
      renderWorkbenchBar();
      renderDrawer();
      return;
    }
    if (t.closest('[data-export-cases]')) {
      triggerTextDownload(exportCompareCasesText(), `跨體系本機個案備份-${todayStr()}.txt`);
      const m = $('cmp-case-msg');
      if (m) m.textContent = '已下載個案備份檔。';
      return;
    }
    if (t.closest('[data-clear-cases]')) {
      clearCompareCases();
      state.activeCaseId = null;
      renderWorkbenchBar();
      renderDrawer();
      const m = $('cmp-case-msg');
      if (m) m.textContent = '已清空本機個案簿。';
    }
  });

  res.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.hasAttribute('data-live-rule') && state.result) {
      const key = t.getAttribute('data-live-rule');
      const val = key === 'trueSolar' ? t.value === '1' : t.value;
      state.rules = normalizeCompareRules({ ...state.rules, [key]: val });
      syncRulesToForm(state.rules);
      recompute(state.result.birth, { computeDiff: key === 'ziweiPreset' || key === 'houseSystem' });
      renderAll();
      return;
    }
    if (t.hasAttribute('data-check-item')) {
      const id = t.getAttribute('data-check-item');
      const set = new Set(state.checklist);
      if (t.checked) set.add(id); else set.delete(id);
      state.checklist = [...set];
      renderConsultantPanel();
      if (brief) brief.refresh();
      return;
    }
    if (t.id === 'cmp-case-import' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        const out = importCompareCasesText(reader.result);
        renderWorkbenchBar();
        renderDrawer();
        const m = $('cmp-case-msg');
        if (m) m.textContent = out.ok ? `已匯入 ${out.count} 筆個案（新增 ${out.added} 筆）。` : out.error;
      };
      reader.readAsText(t.files[0], 'utf-8');
    }
  });

  res.addEventListener('input', (ev) => {
    if (ev.target && ev.target.id === 'cmp-consultant-notes') {
      state.notes = ev.target.value;
      if (brief) brief.refresh();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.drawer) {
      const prev = state.drawer;
      state.drawer = null;
      renderWorkbenchBar();
      renderDrawer();
      const opener = res.querySelector(`[data-drawer="${prev}"]`);
      if (opener && opener.focus) opener.focus();
    }
  });
}

function init() {
  loadPrefs();
  fillBirthSelects('cmp', { requireLatLon: true });
  const maxYear = Math.max(2050, new Date().getFullYear() + 5);
  fillSelect('cmp-y', 1901, maxYear, false);
  if ($('cmp-y')) $('cmp-y').value = 1990;
  on('cmp-compute', 'click', doCompute);
  prefillBirth('cmp');
  bindEvents();
  show('cmp-result', false);
  show('cmp-error', false);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
