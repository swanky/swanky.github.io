// ziwei-ui.js — 紫微斗數頁面主控（ES module）。
// 支援入門／專業／研究三種模式、流派設定、本機命例簿、多層運限疊盤、宮干飛化、自化箭頭、
// 節氣八字整合、多格式高解析匯出，以及三種深度的「帶著命盤去問 AI」。
// 保留 collect() 與 chartOf() 供 observatory/ziwei-page.js 與既有測試直接呼叫。
import {
  computeZiwei, computeHoroscopeAt, computeZiweiBazi, compareSchools, lunarMonthsOfYear,
  timeIndexOf, minutesToTimeBoundary, trueSolarWallClock, shiftTimeSlot,
  sanFangSiZheng, soulPalace, TIME_NAMES, ZiweiError,
} from './ziwei-engine.js';
import {
  DEFAULT_RULES, SCHOOL_PRESETS, MUTAGEN_VARIANTS, SIHUA_PALETTES,
  normalizeRules, decodeRuleCode, describeRules,
} from './ziwei-rules.js';
import { renderZiweiBoard } from './ziwei-board.js';
import { buildZiweiShareSvg, buildZiweiProSvg } from './ziwei-svg.js';
import {
  renderInspector, renderTimelineBar, renderSchoolPanel, renderCasebookPanel, renderResearchWorkbench,
} from './ziwei-panels.js';
import {
  buildZiweiTextReport, loadCases, saveCase, deleteCase, clearCases, exportCasesText, importCasesText,
} from './ziwei-export.js';
import { MAJOR_TEXT, PALACE_TEXT, MUTAGEN_TEXT } from './ziwei-texts.js';
import { ziweiBriefData, ziweiQuickQuestions } from './ziwei-brief.js';
import { ziweiOutlook } from './ziwei-outlook.js';
import { palaceShort, YEAR_WORDS, YEAR_WORDS_KID } from './ziwei-years.js';
import { mountAiBrief, todayStr } from '../core/core-ai-brief.js';
import { downloadPngFromSvg, downloadSvgString } from '../core/core-export.js';
import { zonedToUtc, isDstWallTime } from '../core/core-timezone.js';
import { CITIES } from '../core/core-cities.js';
import { fillBirthSelects, fillSelect } from '../core/core-form.js';
import { prefillBirth } from '../core/core-prefill.js';
import { saveBirth } from '../core/core-birth-handoff.js';
import { $, setHTML, setText, show, on, gtag, esc } from '../core/core-dom.js';

const PREF_KEY = 'swk:ziwei-prefs:v1';

function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return {
        mode: ['basic', 'pro', 'research'].includes(raw.mode) ? raw.mode : 'basic',
        theme: raw.theme === 'dark' ? 'dark' : 'light',
        lens: ['sanhe', 'feixing', 'sihua'].includes(raw.lens) ? raw.lens : 'sanhe',
        rules: normalizeRules(raw.rules || DEFAULT_RULES),
        briefDepth: ['plain', 'pro', 'cross'].includes(raw.briefDepth) ? raw.briefDepth : 'plain',
      };
    }
  } catch { /* 隱私瀏覽模式略過 */ }
  return { mode: 'basic', theme: 'light', lens: 'sanhe', rules: normalizeRules(DEFAULT_RULES), briefDepth: 'plain' };
}

function savePrefs() {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify({
      mode: ui.mode, theme: ui.theme, lens: ui.lens, rules: ui.rules, briefDepth: ui.briefDepth,
    }));
  } catch { /* 略過 */ }
}

const initPrefs = typeof window !== 'undefined' ? loadPrefs() : { mode: 'basic', theme: 'light', lens: 'sanhe', rules: normalizeRules(DEFAULT_RULES), briefDepth: 'plain' };

const ui = {
  mode: initPrefs.mode,          // 'basic' | 'pro' | 'research'
  theme: initPrefs.theme,        // 'light' | 'dark'
  lens: initPrefs.lens,          // 'sanhe' | 'feixing' | 'sihua'
  rules: initPrefs.rules,
  briefDepth: initPrefs.briefDepth,
  detailTab: 'palace',           // 'palace' | 'flying' | 'horoscope' | 'bazi'
  drawer: null,                  // null | 'school' | 'casebook' | 'export'
  diffPreset: 'zhongzhou',
  showDirection: true,
  activeLayers: { decadal: true, age: false, yearly: true, monthly: false, daily: false, hourly: false },
};

let state = {
  chart: null,
  inp: null,
  baseInp: null,
  shiftSlots: 0,
  selected: null,
  trueSolar: null,
  refTrueSolarStr: '',
  used: null,
  bazi: null,
  activeHoroscope: null,
  horoTarget: { dateStr: '', year: 0, lunarMonth: 1, timeIndex: 6 },
  lunarMonths: [],
};

let brief = null;

// 目前表單填的內容；首屏的十二宮盤（observatory/ziwei-page.js）讀同一份
export function collect() {
  const city = CITIES[+$('ziwei-city').value];
  const g = document.querySelector('input[name="ziwei-gender"]:checked');
  const cal = document.querySelector('input[name="ziwei-calendar"]:checked');
  return {
    y: +$('ziwei-y').value, mo: +$('ziwei-mo').value, d: +$('ziwei-d').value,
    h: +$('ziwei-h').value, mi: +$('ziwei-mi').value,
    city, gender: g ? g.value : '',
    useTrueSolar: $('ziwei-true-solar') ? $('ziwei-true-solar').checked : false,
    calendar: cal ? cal.value : 'solar',
    isLeapMonth: $('ziwei-leap-month') ? $('ziwei-leap-month').checked : false,
    name: $('ziwei-name') ? $('ziwei-name').value.trim() : '',
  };
}

function fail(msg) { setText('ziwei-error', msg); show('ziwei-error', true); }

function refDateStr(d = new Date()) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function pad2(n) { return String(n).padStart(2, '0'); }

// 表單內容 → 命盤；保留既有簽名與行為供 observatory/ziwei-page.js 與既有測試共用
export function chartOf(inp, rulesOpt = null) {
  let { y, mo, d, h, mi } = inp;
  const calendar = inp.calendar === 'lunar' ? 'lunar' : 'solar';
  let trueSolar = null;
  let refTrueSolarStr = '';

  if (calendar === 'solar' && inp.city && inp.city.lon != null) {
    try {
      const z = zonedToUtc(y, mo, d, h, mi, inp.city.tz);
      const calcTst = trueSolarWallClock(z.utcMs, inp.city.lon, z.offsetMin);
      refTrueSolarStr = `${calcTst.year}-${pad2(calcTst.month)}-${pad2(calcTst.day)} ${pad2(calcTst.hour)}:${pad2(calcTst.minute)}`;
      if (inp.useTrueSolar) {
        trueSolar = calcTst;
        ({ year: y, month: mo, day: d, hour: h, minute: mi } = trueSolar);
      }
    } catch {
      if (inp.useTrueSolar) throw new ZiweiError('TZ', '時區換算失敗，請確認出生日期與城市，或取消真太陽時換算。');
    }
  } else if (inp.useTrueSolar && calendar === 'solar') {
    throw new ZiweiError('CITY', '換算真太陽時需要出生城市的經度，請選擇城市。');
  }

  const opts = {
    year: y, month: mo, day: d, hour: h, minute: mi,
    gender: inp.gender,
    calendar,
    isLeapMonth: !!inp.isLeapMonth,
    refDate: refDateStr(),
  };
  if (rulesOpt) opts.rules = rulesOpt;
  const chart = computeZiwei(opts);
  return { chart, trueSolar, refTrueSolarStr, used: { y: chart.input.year, mo: chart.input.month, d: chart.input.day, h, mi } };
}

function makeDefaultHoroTarget(now = new Date()) {
  const dateStr = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
  return {
    dateStr,
    year: now.getFullYear(),
    lunarMonth: now.getMonth() + 1,
    timeIndex: timeIndexOf(now.getHours(), now.getMinutes()),
  };
}

function recomputeCurrent(keepSelection = true) {
  if (!state.baseInp) return;
  let activeInp = { ...state.baseInp };
  if (state.shiftSlots !== 0 && activeInp.calendar !== 'lunar') {
    const sh = shiftTimeSlot(activeInp.y, activeInp.mo, activeInp.d, activeInp.h, activeInp.mi, state.shiftSlots);
    activeInp = { ...activeInp, ...sh };
  }
  const made = chartOf(activeInp, ui.rules);
  const prevIdx = keepSelection && state.selected != null ? state.selected : soulPalace(made.chart).index;
  const bazi = computeZiweiBazi({
    year: made.chart.input.year, month: made.chart.input.month, day: made.chart.input.day,
    hour: made.used.h, minute: made.used.mi,
    gender: activeInp.gender, city: activeInp.city, useTrueSolar: activeInp.useTrueSolar,
  }, made.chart);

  const ht = state.horoTarget.dateStr ? state.horoTarget : makeDefaultHoroTarget();
  let activeHoroscope = made.chart.horoscope;
  try {
    activeHoroscope = computeHoroscopeAt(made.chart, ht.dateStr, ht.timeIndex);
  } catch { /* fallback to chart.horoscope */ }

  let lunarMonths = [];
  try { lunarMonths = lunarMonthsOfYear(ht.year); } catch { /* 略過 */ }

  state = {
    ...made,
    inp: activeInp,
    baseInp: state.baseInp,
    shiftSlots: state.shiftSlots,
    selected: prevIdx,
    bazi,
    activeHoroscope,
    horoTarget: ht,
    lunarMonths,
  };
}

function doCompute() {
  show('ziwei-error', false);
  const inp = collect();
  if (!inp.gender) return fail('請選擇性別：紫微斗數的大限方向依性別而不同。');
  state.baseInp = inp;
  state.shiftSlots = 0;
  state.horoTarget = makeDefaultHoroTarget();
  try {
    recomputeCurrent(false);
  } catch (e) {
    return fail((e && e.message) || '排盤失敗，請稍後再試。');
  }
  renderAll();
  gtag('event', 'ziwei_compute', { true_solar: inp.useTrueSolar, mode: ui.mode, preset: ui.rules.preset, calendar: inp.calendar });
  const res = $('ziwei-result');
  if (res && res.scrollIntoView) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---- 各區渲染 ----
function renderWorkbenchBar() {
  const bar = $('ziwei-workbench-bar');
  if (!bar) return;
  const casesCount = loadCases().length;
  const modeDesc = {
    basic: '入門模式：保留清爽命盤與白話說明，快速看懂主星、四化與未來三年。',
    pro: '專業模式：完整星曜與亮度、四組十二神、大小限流年、自化箭頭、宮干飛化、多層疊盤與八字四柱。',
    research: '研究模式：展開全盤飛星矩陣、自化彙整、格局線索、流派差異對照與紫微×八字換運對齊。',
  }[ui.mode];

  bar.innerHTML = `
    <div class="zwbar">
      <div class="zwbar__modes" role="group" aria-label="檢視模式切換">
        <button type="button" data-mode="basic" aria-pressed="${ui.mode === 'basic'}">入門</button>
        <button type="button" data-mode="pro" aria-pressed="${ui.mode === 'pro'}">專業</button>
        <button type="button" data-mode="research" aria-pressed="${ui.mode === 'research'}">研究</button>
      </div>
      <div class="zwbar__actions">
        <button type="button" data-drawer="casebook" aria-expanded="${ui.drawer === 'casebook'}"><i class="bi bi-journal-bookmark" aria-hidden="true"></i> 命例${casesCount ? `（${casesCount}）` : ''}</button>
        <button type="button" data-drawer="school" aria-expanded="${ui.drawer === 'school'}"><i class="bi bi-sliders" aria-hidden="true"></i> 流派設定</button>
        <button type="button" data-toggle-theme aria-pressed="${ui.theme === 'dark'}"><i class="bi ${ui.theme === 'dark' ? 'bi-sun' : 'bi-moon-stars'}" aria-hidden="true"></i> ${ui.theme === 'dark' ? '暖紙盤面' : '深夜盤面'}</button>
        <button type="button" data-drawer="export" aria-expanded="${ui.drawer === 'export'}"><i class="bi bi-download" aria-hidden="true"></i> 匯出與列印</button>
      </div>
    </div>
    <p class="zwbar__desc">${esc(modeDesc)}${ui.mode !== 'basic' ? ` <span class="zwbar__rule">目前流派：${esc(describeRules(ui.rules))}</span>` : ''}</p>`;
}

function renderDrawer() {
  const el = $('ziwei-drawer');
  if (!el) return;
  if (!ui.drawer || !state.chart) {
    el.innerHTML = '';
    el.hidden = true;
    return;
  }
  el.hidden = false;
  if (ui.drawer === 'school') {
    el.innerHTML = renderSchoolPanel(ui.rules, state.chart.ruleCode);
  } else if (ui.drawer === 'casebook') {
    el.innerHTML = renderCasebookPanel(loadCases(), state.baseInp);
  } else if (ui.drawer === 'export') {
    el.innerHTML = `
      <div class="zwexp">
        <div class="zwset__head">
          <div><h3>匯出命盤與列印</h3><p>全部在你的裝置上直接產生檔案，資料不會上傳。</p></div>
          <button type="button" class="zwset__close" data-close-drawer aria-label="關閉匯出選單">關閉</button>
        </div>
        <div class="zwexp__grid">
          <button type="button" data-export="pro-light"><b>下載專業命盤圖（暖紙典藏）</b><small>高解析全資訊圖檔，含全部星曜、十二神、自化箭頭與八字大運</small></button>
          <button type="button" data-export="pro-dark"><b>下載專業命盤圖（深夜觀星）</b><small>高解析深色典藏版，適合平板與大螢幕閱覽</small></button>
          <button type="button" data-export="share"><b>存成社群分享圖</b><small>精簡版命盤圖卡，方便傳給朋友或存進相簿</small></button>
          <button type="button" data-export="svg"><b>下載無損向量原檔</b><small>可任意放大不失真，適合專業研究與印刷</small></button>
          <button type="button" data-export="text"><b>下載完整文字命盤書</b><small>結構化純文字檔，含十二宮、自化、飛星、運限與八字</small></button>
          <button type="button" data-export="copy"><b>複製完整命盤文字</b><small>直接貼到筆記本或任何聊天視窗</small></button>
          <button type="button" data-export="print"><b>列印整頁命盤</b><small>開啟專屬乾淨列印版面，可紙本列印或另存電子檔留存</small></button>
        </div>
        <p class="zwset__msg" id="zw-export-msg" aria-live="polite"></p>
      </div>`;
  }
}

function renderLensBar() {
  const el = $('ziwei-lens-bar');
  if (!el || !state.chart) return;
  if (ui.mode === 'basic') {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  el.hidden = false;
  const p = state.chart.palaces[state.selected];
  el.innerHTML = `
    <div class="zwlens">
      <div class="zwlens__group" role="group" aria-label="盤面分析視角">
        <button type="button" data-lens="sanhe" aria-pressed="${ui.lens === 'sanhe'}">三合</button>
        <button type="button" data-lens="feixing" aria-pressed="${ui.lens === 'feixing'}">飛星</button>
        <button type="button" data-lens="sihua" aria-pressed="${ui.lens === 'sihua'}">四化</button>
      </div>
      <span class="zwlens__hint">${ui.lens === 'feixing' ? `已標示「${esc(p.stem + p.branch)} ${esc(p.name)}」飛出的祿權科忌射線與忌沖位` : ui.lens === 'sihua' ? '突顯生年與運限四化、自化箭頭，淡化無四化雜曜' : `已標示「${esc(p.name)}」三方四正連線（對宮與三合）`}</span>
      <label class="zwlens__dir"><input type="checkbox" id="zw-toggle-dir"${ui.showDirection ? ' checked' : ''}> 盤外方位</label>
    </div>`;
}

function renderBoard() {
  const { chart, selected, inp, bazi, trueSolar, refTrueSolarStr, activeHoroscope, shiftSlots } = state;
  const clockStr = `${inp.y}-${pad2(inp.mo)}-${pad2(inp.d)} ${pad2(inp.h)}:${pad2(inp.mi)}`;
  setHTML('ziwei-board', renderZiweiBoard(chart, {
    mode: ui.mode,
    theme: ui.theme,
    lens: ui.lens,
    selected,
    name: inp.name,
    cityZh: inp.city ? inp.city.zh : '',
    bazi,
    trueSolar,
    refTrueSolarStr,
    clockStr,
    horoscope: activeHoroscope,
    activeLayers: ui.activeLayers,
    shiftSlots,
    showDirection: ui.showDirection,
  }));
}

function renderTimeline() {
  const el = $('ziwei-timeline');
  if (!el || !state.chart) return;
  if (ui.mode === 'basic') {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  el.hidden = false;
  el.innerHTML = renderTimelineBar(state.chart, {
    horoscope: state.activeHoroscope,
    activeLayers: ui.activeLayers,
    horoTarget: state.horoTarget,
    lunarMonths: state.lunarMonths,
  });
}

function renderDetail() {
  if (!state.chart) return;
  setHTML('ziwei-detail', renderInspector(state.chart, {
    selected: state.selected,
    mode: ui.mode,
    detailTab: ui.detailTab,
    activeHoroscope: state.activeHoroscope,
    bazi: state.bazi,
  }));
}

function renderResearch() {
  const el = $('ziwei-research');
  if (!el || !state.chart) return;
  if (ui.mode !== 'research') {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  el.hidden = false;
  const palette = SIHUA_PALETTES[ui.rules.sihuaPalette] || SIHUA_PALETTES.wenmo;
  const targetPreset = SCHOOL_PRESETS[ui.diffPreset] || SCHOOL_PRESETS.zhongzhou;
  let diffResult = null;
  try {
    diffResult = compareSchools({
      year: state.chart.input.year, month: state.chart.input.month, day: state.chart.input.day,
      hour: state.used.h, minute: state.used.mi, gender: state.inp.gender,
    }, ui.rules, targetPreset.rules);
  } catch { /* 略過 */ }

  el.innerHTML = renderResearchWorkbench(state.chart, {
    bazi: state.bazi,
    selected: state.selected,
    diffPreset: ui.diffPreset,
    diffResult,
    palette,
  });
}

function renderSummary() {
  const { chart, trueSolar, used, inp, bazi } = state;
  const soul = soulPalace(chart);
  const P = chart.palaces;
  const palette = SIHUA_PALETTES[ui.rules.sihuaPalette] || SIHUA_PALETTES.wenmo;
  const soulStars = soul.major.length ? soul.major.map((s) => s.name).join('、') : `空宮（借對宮 ${P[sanFangSiZheng(soul.index).opposite].major.map((s) => s.name).join('、') || '—'}）`;
  const body = P.find((p) => p.isBody);
  const cards = [
    { label: '命宮主星・你是什麼樣的人', big: soulStars, sub: soul.major[0] && MAJOR_TEXT[soul.major[0].name] ? MAJOR_TEXT[soul.major[0].name].key : '可塑性高、隨環境調整' },
    { label: '身宮・中年後的重心', big: `${body.name}`, sub: PALACE_TEXT[body.name] || PALACE_TEXT[body.canonicalName] || '' },
    { label: '五行局・命主・身主・子斗', big: `${chart.yinYangGender} ${chart.fiveElementsClass}`, sub: `命主 ${chart.soul}・身主 ${chart.body}・子斗 ${chart.ziDou}${chart.originalPalaceName ? `・來因${chart.originalPalaceName}` : ''}` },
  ];
  if (bazi) {
    cards.push({ label: '八字日主・節氣四柱', big: `${bazi.analysis.dayGanName}${bazi.analysis.dayWuxing}（${bazi.analysis.strength.tendency}）`, sub: `${bazi.solarStr}・起運 ${bazi.luck.years}年${bazi.luck.months}月` });
  }
  setHTML('ziwei-summary', cards.map((c) => `<div class="zw-card"><span class="zw-card-label">${esc(c.label)}</span><b>${esc(c.big)}</b><p>${esc(c.sub)}</p></div>`).join(''));
  setHTML('ziwei-sihua', chart.birthMutagen.map((m) => `<li><span class="zw-mut" style="background:${palette[m.mutagen]}">化${esc(m.mutagen)}</span><b>${esc(m.star)}</b>在<b>${esc(m.palace)}</b><small>${esc(MUTAGEN_TEXT[m.mutagen].text)}</small></li>`).join(''));

  const notes = [];
  if (state.shiftSlots !== 0) {
    notes.push(`<b>定盤時辰微調中：</b>目前往前／後移動了 ${state.shiftSlots > 0 ? `+${state.shiftSlots}` : state.shiftSlots} 個時辰（顯示 ${pad2(used.h)}:${pad2(used.mi)} ${TIME_NAMES[timeIndexOf(used.h, used.mi)]}），點中宮「復原」可回到原本輸入時間。`);
  }
  if (trueSolar) notes.push(`已依${esc(inp.city.zh)}的經度換算真太陽時（${trueSolar.correctionMin >= 0 ? '+' : ''}${trueSolar.correctionMin} 分鐘），排盤使用 ${pad2(used.h)}:${pad2(used.mi)}，落在${TIME_NAMES[timeIndexOf(used.h, used.mi)]}。`);
  const edge = minutesToTimeBoundary(used.h, used.mi);
  if (edge <= 15) notes.push(`<b>提醒：</b>出生時間距離時辰交界只有 ${edge} 分鐘，若記錄的時間有些微誤差，命盤可能整張不同。可用盤中央的「時↑」「時↓」或勾選「真太陽時」比較看看。`);
  if (!trueSolar && inp.calendar !== 'lunar' && inp.city && isDstWallTime(inp.y, inp.mo, inp.d, inp.h, inp.mi, inp.city.tz)) {
    notes.push(`<b>夏令時間提醒：</b>你出生的時間，${esc(inp.city.zh)}正在實施夏令時間（時鐘比標準時間快一小時）。紫微傳統上用標準時間排時辰，建議把出生時間減一小時再排一次，或勾選「真太陽時」讓系統自動換算。`);
  }
  if (ui.rules.preset !== 'standard' || Object.keys(ui.rules.mutagens || {}).length) {
    notes.push(`<b>目前流派設定：</b>${esc(describeRules(ui.rules))}（規則碼 ${esc(chart.ruleCode)}）。點上方「流派設定」可隨時切回通行預設。`);
  }
  setHTML('ziwei-notes', notes.map((n) => `<p>${n}</p>`).join(''));
  show('ziwei-notes', notes.length > 0);
}

function renderFortune() {
  const h = state.activeHoroscope || state.chart.horoscope;
  if (!h) { show('ziwei-fortune-panel', false); return; }
  const palette = SIHUA_PALETTES[ui.rules.sihuaPalette] || SIHUA_PALETTES.wenmo;
  const ml = (arr) => arr.map((m) => `<li><span class="zw-mut" style="background:${palette[m.mutagen]}">化${esc(m.mutagen)}</span>${esc(m.star)}${m.palace ? `<small>→ 本命${esc(m.palace)}</small>` : ''}</li>`).join('');
  setHTML('ziwei-fortune', `
    <div class="zw-fortune-col"><h4>${h.decadal.childhood ? `童限・虛歲 ${h.decadal.firstAge} 歲起走第一個大限` : `檢視大限・${h.decadal.range ? h.decadal.range.join('–') : ''} 歲`}</h4><p>${h.decadal.childhood ? '在那之前逐年換宮位看，今年看' : '走在'}本命<b>${esc(h.decadal.palace)}</b>（${esc(h.decadal.stemBranch)}）：${esc(PALACE_TEXT[h.decadal.palace] || '')}</p><ul class="zw-mlist">${ml(h.decadal.mutagen)}</ul></div>
    <div class="zw-fortune-col"><h4>${esc(h.yearly.stemBranch)} 流年${h.monthly ? `・${esc(h.monthly.stemBranch)} 流月` : ''}</h4><p>流年命宮落在本命<b>${esc(h.yearly.palace)}</b>（斗君在${esc(h.flowDouJun || '—')}）：${esc(PALACE_TEXT[h.yearly.palace] || '')}</p><ul class="zw-mlist">${ml(h.yearly.mutagen)}</ul></div>`);
  show('ziwei-fortune-panel', true);
}

function renderYears() {
  const c = state.chart; if (!c || !$('ziwei-years')) return;
  const o = ziweiOutlook(c, todayStr()); const P = c.palaces;
  setHTML('ziwei-years', o.years.map((y) => {
    const kid = y.year - c.input.year < 18; const name = P[y.index].canonicalName || P[y.index].name;
    const [head, line] = (kid && YEAR_WORDS_KID[name]) || YEAR_WORDS[name] || [name, ''];
    const to = (k) => { const m = y.mutagen.find((x) => x.mutagen === k); return m && m.index >= 0 ? palaceShort(P[m.index].canonicalName || P[m.index].name, kid) : ''; };
    const md = (s) => `${+s.slice(5, 7)} 月 ${+s.slice(8)} 日`; const left = y.year === o.now && o.daysLeft <= 100 ? `到 ${md(y.to)}` : `${md(y.from)}起`;
    return `<li><p class="zw-yr"><b>${y.year}</b><span>${esc(y.ganzhi)}・${left}</span></p><h4>${esc(head)}</h4><p>${esc(line)}</p>`
      + `<dl>${to('祿') ? `<div><dt>比較順手</dt><dd>${esc(to('祿'))}</dd></div>` : ''}${to('忌') ? `<div><dt>多花心思</dt><dd>${esc(to('忌'))}</dd></div>` : ''}</dl>${y.flags.map((f) => `<p class="zw-yf">${esc(f)}</p>`).join('')}</li>`;
  }).join(''));
  $('ziwei-years').style.setProperty('--n', o.years.length);
  show('ziwei-years-panel', true);
}

function renderBriefControls() {
  const host = $('ziwei-brief-mode');
  if (!host || !state.chart) return;
  const qList = ziweiQuickQuestions(state.chart, {
    selectedPalaceIndex: state.selected,
    activeHoroscope: ui.mode !== 'basic' ? state.activeHoroscope : null,
    bazi: state.bazi,
    depth: ui.briefDepth,
  });
  host.innerHTML = `
    <div class="zwbm">
      <div class="zwbm__seg" role="group" aria-label="AI 提問解盤深度">
        <button type="button" data-brief-depth="plain" aria-pressed="${ui.briefDepth === 'plain'}"><b>白話生活解讀</b><small>適合一般閱讀，直接聊生活與建議</small></button>
        <button type="button" data-brief-depth="pro" aria-pressed="${ui.briefDepth === 'pro'}"><b>專業三合＋飛星</b><small>附完整十二神、自化、飛星與疊盤</small></button>
        <button type="button" data-brief-depth="cross" aria-pressed="${ui.briefDepth === 'cross'}"${state.bazi ? '' : ' disabled'}><b>紫微 × 八字合參</b><small>同時附上紫微全盤與節氣八字大運</small></button>
      </div>
      ${qList.length ? `<div class="zwbm__qs"><span>依這張盤推薦追問：</span>${qList.map((q) => `<button type="button" class="zwbm__q" data-add-q="${esc(q)}">＋ ${esc(q)}</button>`).join('')}</div>` : ''}
    </div>`;
}

function renderAll() {
  renderWorkbenchBar();
  renderDrawer();
  renderSummary();
  renderLensBar();
  renderBoard();
  renderTimeline();
  renderDetail();
  renderResearch();
  renderFortune();
  renderBriefControls();
  show('ziwei-result', true);
  setTimeout(renderYears, 50);

  if (!brief) {
    brief = mountAiBrief($('ziwei-brief'), {
      gaTool: 'ziwei',
      system: '紫微斗數',
      intro: '寫下近況和想問的事，選擇白話、專業飛星或紫微×八字合參深度，我們會把整張命盤、自化、運限與未來三年一起整理好。',
      getData: ({ hidePersonal, today }) => (state.chart ? ziweiBriefData(state.chart, {
        name: state.inp.name,
        trueSolar: state.trueSolar,
        hidePersonal,
        today,
        depth: ui.briefDepth,
        bazi: state.bazi,
        activeHoroscope: ui.mode !== 'basic' ? state.activeHoroscope : null,
        selectedPalaceIndex: state.selected,
      }) : null),
      getAge: () => {
        if (!state.chart) return null;
        const n = new Date(); const i = state.chart.input;
        return n.getFullYear() - i.year - ((n.getMonth() + 1 < i.month || (n.getMonth() + 1 === i.month && n.getDate() < i.day)) ? 1 : 0);
      },
      getKey: () => (state.chart ? [state.chart.input.year, state.chart.input.month, state.chart.input.day, state.chart.input.gender].join('-') : ''),
    });
  } else {
    brief.refresh();
  }
}

// ---- 匯出實作 ----
function triggerTextDownload(content, filename, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function handleExport(kind) {
  if (!state.chart) return;
  const msg = (t) => { const el = $('zw-export-msg'); if (el) el.textContent = t; };
  const dateTag = todayStr();
  const clockStr = `${state.inp.y}-${pad2(state.inp.mo)}-${pad2(state.inp.d)} ${pad2(state.inp.h)}:${pad2(state.inp.mi)}`;
  const metaPayload = {
    tool: 'ziwei', v: 2,
    date: state.chart.solarDate, time: `${pad2(state.used.h)}:${pad2(state.used.mi)}`,
    gender: state.inp.gender, ruleCode: state.chart.ruleCode,
  };

  if (kind === 'pro-light' || kind === 'pro-dark') {
    const theme = kind === 'pro-dark' ? 'dark' : 'light';
    const card = buildZiweiProSvg(state.chart, {
      theme, selected: state.selected, name: state.inp.name, cityZh: state.inp.city ? state.inp.city.zh : '',
      bazi: state.bazi, horoscope: state.activeHoroscope,
      clockStr, trueSolarStr: state.refTrueSolarStr,
    });
    downloadPngFromSvg({
      svg: card.svg, width: card.w, height: card.h, scale: 2,
      background: theme === 'dark' ? '#0f1424' : '#fffaf0',
      filename: `ziwei-pro-${theme}-${dateTag}.png`,
      itxt: { keyword: 'swanky-ziwei', json: metaPayload },
    });
    msg('已開始下載高解析專業命盤圖。');
  } else if (kind === 'share') {
    const card = buildZiweiShareSvg(state.chart, { name: state.inp.name });
    downloadPngFromSvg({
      svg: card.svg, width: card.w, height: card.h, scale: 1, background: '#0f1424',
      filename: `ziwei-share-${dateTag}.png`,
      itxt: { keyword: 'swanky-ziwei', json: metaPayload },
    });
    msg('已開始下載社群分享圖。');
  } else if (kind === 'svg') {
    const card = buildZiweiProSvg(state.chart, {
      theme: ui.theme, selected: state.selected, name: state.inp.name, cityZh: state.inp.city ? state.inp.city.zh : '',
      bazi: state.bazi, horoscope: state.activeHoroscope,
      clockStr, trueSolarStr: state.refTrueSolarStr,
    });
    downloadSvgString({ svg: card.svg, filename: `ziwei-vector-${dateTag}.svg` });
    msg('已下載無損向量命盤原檔。');
  } else if (kind === 'text') {
    const txt = buildZiweiTextReport(state.chart, {
      name: state.inp.name, bazi: state.bazi, horoscope: state.activeHoroscope, trueSolar: state.trueSolar,
    });
    triggerTextDownload(txt, `紫微完整命盤-${dateTag}.txt`);
    msg('已下載完整文字命盤書。');
  } else if (kind === 'copy') {
    const txt = buildZiweiTextReport(state.chart, {
      name: state.inp.name, bazi: state.bazi, horoscope: state.activeHoroscope, trueSolar: state.trueSolar,
    });
    navigator.clipboard.writeText(txt).then(
      () => msg('已複製完整命盤文字到剪貼簿。'),
      () => msg('無法存取剪貼簿，請改用「下載完整文字命盤書」。'),
    );
  } else if (kind === 'print') {
    if (ui.mode === 'basic') {
      ui.mode = 'pro';
      renderAll();
    }
    ui.drawer = null;
    renderDrawer();
    setTimeout(() => window.print(), 80);
  }
  gtag('event', 'ziwei_export', { kind });
}

// ---- 事件處理 ----
function jumpToPalace(idx) {
  if (!state.chart || idx < 0 || idx > 11) return;
  state.selected = idx;
  renderLensBar();
  renderBoard();
  renderDetail();
  renderResearch();
  renderBriefControls();
  if (brief) brief.refresh();
  gtag('event', 'ziwei_palace', { palace: state.chart.palaces[idx].name });
}

function updateHoroscopeTarget(patch) {
  if (!state.chart) return;
  state.horoTarget = { ...state.horoTarget, ...patch };
  try {
    state.activeHoroscope = computeHoroscopeAt(state.chart, state.horoTarget.dateStr, state.horoTarget.timeIndex);
    state.lunarMonths = lunarMonthsOfYear(state.horoTarget.year);
  } catch { /* 略過無效日期 */ }
  renderBoard();
  renderTimeline();
  renderDetail();
  renderFortune();
  renderBriefControls();
  if (brief) brief.refresh();
}

function applyRules(nextRules) {
  ui.rules = normalizeRules(nextRules);
  savePrefs();
  if (state.baseInp) {
    recomputeCurrent(true);
    renderAll();
  }
}

function loadCaseIntoForm(c) {
  if ($('ziwei-y')) $('ziwei-y').value = c.y;
  if ($('ziwei-mo')) { $('ziwei-mo').value = c.mo; $('ziwei-mo').dispatchEvent(new Event('change')); }
  if ($('ziwei-d')) $('ziwei-d').value = c.d;
  if ($('ziwei-h')) $('ziwei-h').value = c.h;
  if ($('ziwei-mi')) $('ziwei-mi').value = c.mi || 0;
  const ci = CITIES.findIndex((x) => x.zh === c.cityZh);
  if (ci >= 0 && $('ziwei-city')) $('ziwei-city').value = ci;
  const gr = document.querySelector(`input[name="ziwei-gender"][value="${c.gender}"]`);
  if (gr) gr.checked = true;
  const cal = document.querySelector(`input[name="ziwei-calendar"][value="${c.calendar || 'solar'}"]`);
  if (cal) { cal.checked = true; syncCalendarUI(); }
  if ($('ziwei-leap-month')) $('ziwei-leap-month').checked = !!c.isLeapMonth;
  if ($('ziwei-true-solar')) $('ziwei-true-solar').checked = !!c.useTrueSolar;
  if ($('ziwei-name')) $('ziwei-name').value = c.name || '';
  if (c.ruleCode) {
    const dec = decodeRuleCode(c.ruleCode);
    if (dec) ui.rules = dec;
  }
  ui.drawer = null;
  doCompute();
}

function syncCalendarUI() {
  const cal = document.querySelector('input[name="ziwei-calendar"]:checked');
  const isLunar = cal && cal.value === 'lunar';
  const leapWrap = $('ziwei-leap-wrap');
  if (leapWrap) leapWrap.hidden = !isLunar;
  const ts = $('ziwei-true-solar');
  if (ts) ts.disabled = !!isLunar;
}

function bindResultEvents() {
  const res = $('ziwei-result');
  if (!res) return;

  res.addEventListener('click', (ev) => {
    const t = ev.target;

    // 切換模式（入門／專業／研究）
    const modeBtn = t.closest('[data-mode]');
    if (modeBtn) {
      ui.mode = modeBtn.getAttribute('data-mode');
      if (ui.mode === 'pro' && ui.briefDepth === 'plain') ui.briefDepth = 'pro';
      if (ui.mode === 'research' && state.bazi) ui.briefDepth = 'cross';
      if (ui.mode === 'basic') ui.briefDepth = 'plain';
      savePrefs();
      renderAll();
      gtag('event', 'ziwei_mode', { mode: ui.mode });
      return;
    }

    // 開關工具抽屜（命例／流派設定／匯出）
    const drBtn = t.closest('[data-drawer]');
    if (drBtn) {
      const k = drBtn.getAttribute('data-drawer');
      ui.drawer = ui.drawer === k ? null : k;
      renderWorkbenchBar();
      renderDrawer();
      return;
    }
    if (t.closest('[data-close-drawer]')) {
      ui.drawer = null;
      renderWorkbenchBar();
      renderDrawer();
      return;
    }

    // 暖紙／深夜盤面主題切換
    if (t.closest('[data-toggle-theme]')) {
      ui.theme = ui.theme === 'dark' ? 'light' : 'dark';
      savePrefs();
      renderWorkbenchBar();
      renderBoard();
      return;
    }

    // 三合／飛星／四化鏡頭
    const lensBtn = t.closest('[data-lens]');
    if (lensBtn) {
      ui.lens = lensBtn.getAttribute('data-lens');
      if (ui.lens === 'feixing') ui.detailTab = 'flying';
      savePrefs();
      renderLensBar();
      renderBoard();
      renderDetail();
      return;
    }

    // 中宮 時↑／時↓／復原 定盤按鈕
    const shiftBtn = t.closest('[data-shift]');
    if (shiftBtn) {
      const d = Number(shiftBtn.getAttribute('data-shift'));
      state.shiftSlots = d === 0 ? 0 : state.shiftSlots + d;
      recomputeCurrent(true);
      renderAll();
      return;
    }

    // 點盤上宮位或連結跳轉宮位
    const jump = t.closest('[data-jump]');
    if (jump) {
      jumpToPalace(Number(jump.getAttribute('data-jump')));
      return;
    }
    const cell = t.closest('.zw-cell');
    if (cell) {
      jumpToPalace(Number(cell.getAttribute('data-idx')));
      return;
    }

    // 右側檢視器頁籤
    const tabBtn = t.closest('[data-tab]');
    if (tabBtn) {
      ui.detailTab = tabBtn.getAttribute('data-tab');
      renderDetail();
      return;
    }

    // 時間軸：點大限／流年／流月／回到今天
    const decBtn = t.closest('[data-pick-dec]');
    if (decBtn) {
      const y = Number(decBtn.getAttribute('data-start-year'));
      ui.activeLayers.decadal = true;
      updateHoroscopeTarget({ year: y, dateStr: `${y}-07-01` });
      return;
    }
    const yrBtn = t.closest('[data-pick-year]');
    if (yrBtn) {
      const y = Number(yrBtn.getAttribute('data-pick-year'));
      ui.activeLayers.yearly = true;
      updateHoroscopeTarget({ year: y, dateStr: `${y}-07-01` });
      return;
    }
    const moBtn = t.closest('[data-pick-month]');
    if (moBtn) {
      const m = Number(moBtn.getAttribute('data-pick-month'));
      const ds = moBtn.getAttribute('data-mid-solar');
      const [yy, mm, dd] = ds.split('-').map(Number);
      ui.activeLayers.monthly = true;
      updateHoroscopeTarget({ lunarMonth: m, dateStr: `${yy}-${pad2(mm)}-${pad2(dd)}` });
      return;
    }
    if (t.closest('[data-pick-today]')) {
      updateHoroscopeTarget(makeDefaultHoroTarget());
      return;
    }

    // 流派預設
    const preBtn = t.closest('[data-preset]');
    if (preBtn) {
      const id = preBtn.getAttribute('data-preset');
      if (SCHOOL_PRESETS[id]) applyRules({ ...ui.rules, ...SCHOOL_PRESETS[id].rules, preset: id });
      return;
    }
    if (t.closest('[data-apply-code]')) {
      const inp = $('zw-rule-code');
      const dec = decodeRuleCode(inp ? inp.value : '');
      const msg = $('zw-rule-msg');
      if (!dec) { if (msg) msg.textContent = '規則碼格式不正確，請確認是否為 SW- 開頭的 9 碼。'; return; }
      applyRules({ ...ui.rules, ...dec });
      if ($('zw-rule-msg')) $('zw-rule-msg').textContent = '已套用這組流派規則。';
      return;
    }
    if (t.closest('[data-copy-code]')) {
      const code = state.chart ? state.chart.ruleCode : '';
      navigator.clipboard.writeText(code).then(() => {
        const msg = $('zw-rule-msg'); if (msg) msg.textContent = `已複製規則碼 ${code}。`;
      }).catch(() => {});
      return;
    }

    // 命例簿操作
    if (t.closest('[data-save-case]')) {
      if (!state.baseInp) return;
      const label = $('zw-case-label') ? $('zw-case-label').value.trim() : '';
      const note = $('zw-case-note') ? $('zw-case-note').value.trim() : '';
      saveCase({
        ...state.baseInp,
        cityZh: state.baseInp.city ? state.baseInp.city.zh : '台北市',
        label: label || state.baseInp.name || `${state.baseInp.y}-${pad2(state.baseInp.mo)}-${pad2(state.baseInp.d)}`,
        note,
        ruleCode: state.chart ? state.chart.ruleCode : '',
      });
      renderWorkbenchBar();
      renderDrawer();
      const msg = $('zw-case-msg'); if (msg) msg.textContent = '已存入本機命例簿。';
      return;
    }
    const loadBtn = t.closest('[data-load-case]');
    if (loadBtn) {
      const id = loadBtn.getAttribute('data-load-case');
      const found = loadCases().find((c) => c.id === id);
      if (found) loadCaseIntoForm(found);
      return;
    }
    const delBtn = t.closest('[data-del-case]');
    if (delBtn) {
      deleteCase(delBtn.getAttribute('data-del-case'));
      renderWorkbenchBar();
      renderDrawer();
      return;
    }
    if (t.closest('[data-export-cases]')) {
      triggerTextDownload(exportCasesText(), `紫微命例備份-${todayStr()}.txt`);
      const msg = $('zw-case-msg'); if (msg) msg.textContent = '已下載命例備份檔。';
      return;
    }
    if (t.closest('[data-clear-cases]')) {
      clearCases();
      renderWorkbenchBar();
      renderDrawer();
      const msg = $('zw-case-msg'); if (msg) msg.textContent = '已清空本機命例。';
      return;
    }

    // 匯出選單
    const expBtn = t.closest('[data-export]');
    if (expBtn) {
      handleExport(expBtn.getAttribute('data-export'));
      return;
    }

    // AI 提問深度與智慧快選問題
    const bdBtn = t.closest('[data-brief-depth]');
    if (bdBtn) {
      ui.briefDepth = bdBtn.getAttribute('data-brief-depth');
      savePrefs();
      renderBriefControls();
      if (brief) brief.refresh();
      return;
    }
    const qBtn = t.closest('[data-add-q]');
    if (qBtn) {
      const q = qBtn.getAttribute('data-add-q');
      const box = $('ziwei-brief-say');
      if (box && q) {
        const cur = box.value.trim();
        if (!cur.includes(q)) box.value = cur ? `${cur}\n${q}` : q;
        box.dispatchEvent(new Event('input'));
        box.focus();
      }
      return;
    }

    // 跨體系帶入生日（跳八字／人類圖／星座／四套對照）
    const carry = t.closest('[data-carry]');
    if (carry && state.chart) {
      saveBirth({
        year: state.chart.input.year, month: state.chart.input.month, day: state.chart.input.day,
        hour: state.used.h, minute: state.used.mi,
        unknownTime: false,
        place: state.inp.city ? state.inp.city.zh : '台北市',
        name: state.inp.name || '',
        from: 'ziwei',
      });
    }
  });

  res.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.id === 'zw-toggle-dir') {
      ui.showDirection = t.checked;
      renderBoard();
      return;
    }
    if (t.hasAttribute('data-layer-toggle')) {
      ui.activeLayers[t.getAttribute('data-layer-toggle')] = t.checked;
      renderBoard();
      renderDetail();
      return;
    }
    if (t.id === 'zw-horo-date' && t.value) {
      const y = Number(t.value.slice(0, 4));
      updateHoroscopeTarget({ dateStr: t.value, year: y });
      return;
    }
    if (t.id === 'zw-horo-time') {
      ui.activeLayers.hourly = true;
      updateHoroscopeTarget({ timeIndex: Number(t.value) });
      return;
    }
    if (t.hasAttribute('data-mut-stem')) {
      const stem = t.getAttribute('data-mut-stem');
      const stars = t.value.split(',');
      applyRules({ ...ui.rules, preset: 'custom', mutagens: { ...ui.rules.mutagens, [stem]: stars } });
      return;
    }
    if (t.hasAttribute('data-rule')) {
      const key = t.getAttribute('data-rule');
      const next = { ...ui.rules, [key]: t.value };
      if (!['selfHuaMode', 'sihuaPalette'].includes(key)) next.preset = 'custom';
      applyRules(next);
      return;
    }
    if (t.hasAttribute('data-rule-bool')) {
      const key = t.getAttribute('data-rule-bool');
      applyRules({ ...ui.rules, preset: 'custom', [key]: t.checked });
      return;
    }
    if (t.id === 'zw-diff-preset') {
      ui.diffPreset = t.value;
      renderResearch();
      return;
    }
    if (t.id === 'zw-case-import' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        const resImp = importCasesText(reader.result);
        renderWorkbenchBar();
        renderDrawer();
        const msg = $('zw-case-msg');
        if (msg) msg.textContent = resImp.ok ? `已匯入 ${resImp.count} 筆命例（新增 ${resImp.added} 筆）。` : resImp.error;
      };
      reader.readAsText(t.files[0], 'utf-8');
    }
  });

  // 鍵盤無障礙：Esc 關閉抽屜並還原焦點；左右方向鍵切換右側四個檢視頁籤
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ui.drawer) {
      const prev = ui.drawer;
      ui.drawer = null;
      renderWorkbenchBar();
      renderDrawer();
      const opener = res.querySelector(`[data-drawer="${prev}"]`);
      if (opener && opener.focus) opener.focus();
      return;
    }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && document.activeElement && document.activeElement.matches('.zwd__tabs [role="tab"]')) {
      const tabs = [...res.querySelectorAll('.zwd__tabs [role="tab"]')];
      const idx = tabs.indexOf(document.activeElement);
      if (idx >= 0) {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        ui.detailTab = tabs[nextIdx].getAttribute('data-tab');
        renderDetail();
        const newTab = res.querySelector(`.zwd__tabs [data-tab="${ui.detailTab}"]`);
        if (newTab && newTab.focus) newTab.focus();
      }
    }
  });
}

// 手機上命盤在畫面中時，暫時藏起右下「回到頂端」浮鈕，避免它壓住右下角的宮位
function watchBoardForFloatingButton() {
  const board = $('ziwei-board');
  if (!board || typeof IntersectionObserver === 'undefined') return;
  new IntersectionObserver((entries) => {
    for (const e of entries) document.body.classList.toggle('zw-board-inview', e.isIntersecting);
  }, { threshold: 0, rootMargin: '-15% 0px -15% 0px' }).observe(board);
}

function init() {
  watchBoardForFloatingButton();
  fillBirthSelects('ziwei', { requireLatLon: false });
  // 擴充年份範圍至 1901–2050，方便研究歷史與未來案例（含 2027）
  const maxYear = Math.max(2050, new Date().getFullYear() + 5);
  fillSelect('ziwei-y', 1901, maxYear, false);
  if ($('ziwei-y')) $('ziwei-y').value = 1990;
  const carried = prefillBirth('ziwei');
  if (carried) gtag('event', 'ziwei_prefilled', { source: carried.from || 'human_design' });

  document.querySelectorAll('input[name="ziwei-calendar"]').forEach((r) => r.addEventListener('change', syncCalendarUI));
  syncCalendarUI();

  on('ziwei-compute', 'click', doCompute);
  on('ziwei-share', 'click', () => handleExport('share'));
  bindResultEvents();
  show('ziwei-result', false);
  show('ziwei-error', false);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
