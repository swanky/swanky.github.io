// hd-form.js — 出生資料表單 factory（單人頁與合盤頁共用；合盤頁 A/B 各實例化一次）。
// 從 hd-ui.js 抽出：年月日時分選單、手動 UTC 偏移、城市搜尋（searchCities autocomplete）、
// 未知時間 checkbox 的時分停用鉤。DOM id 以 prefix 參數化：單人頁 'hd'（hd-year…），
// 合盤頁 'hd-a'／'hd-b'（hd-a-year…）。每實例自有 tz/cityLabel 狀態（原 hd-ui 模組級 state 局部化）。
// 欄位旁的錯誤提示（showFieldError／clearFieldError／focusField）也在這裡，兩頁共用；
// 驗證規則與訊息文字在 hd-form-validate.js（純函式、可測）。
import { searchCities, matchCity } from './hd-cities.js';
import { $, setVal, on, gtag } from '../core/core-dom.js';

function fillSelect(sel, items) {
  if (!sel) return;
  sel.innerHTML = items.map((it) => `<option value="${it.v}">${it.t}</option>`).join('');
}
function range(a, b) { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; }
function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
function offsetLabel(min) {
  const sign = min < 0 ? '-' : '+';
  const abs = Math.abs(min);
  return `UTC${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`;
}

const MANUAL_OFFSETS = [-720, -660, -600, -540, -480, -420, -360, -300, -240, -210, -180, -120, -60, 0,
  60, 120, 180, 210, 240, 270, 300, 330, 345, 360, 390, 420, 480, 540, 570, 600, 630, 660, 720, 765, 780, 840];

// 每個錯誤欄位對應的輸入元件（第一個＝聚焦目標）
const FIELD_INPUTS = {
  birth_date: ['year', 'month', 'day'],
  birth_time: ['hour', 'minute'],
  birthplace: ['city-search'],
};

const prefersReducedMotion = () => {
  try { return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; } catch (_) { return false; }
};

export function createBirthForm({ prefix = 'hd', onErrorsChange = null } = {}) {
  const state = { tz: null, cityLabel: null, errors: {} };
  const eid = (n) => `${prefix}-${n}`;
  const el = (n) => $(eid(n));
  let openSuggestions = () => {};

  // ---- 欄位旁錯誤提示 ----
  // 訊息放在「欄位標題與輸入框之間」：手機鍵盤彈出、城市清單往下展開時都不會蓋到它。
  // 舊版快取 HTML 缺容器時一律略過、不拋錯。
  const fieldBox = (field) => {
    const first = el(FIELD_INPUTS[field]?.[0]);
    return first && typeof first.closest === 'function' ? first.closest('.hd-field') : null;
  };
  const errId = (field) => eid(`${field.replace('_', '-')}-error`);
  function setDescribedBy(input, id, add) {
    if (!input || typeof input.getAttribute !== 'function') return;
    const ids = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter((x) => x && x !== id);
    if (add) ids.push(id);
    if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
    else input.removeAttribute('aria-describedby');
  }
  function notifyErrors() {
    if (typeof onErrorsChange === 'function') onErrorsChange(Object.keys(state.errors));
  }
  function showFieldError(field, message, type = 'invalid') {
    state.errors[field] = type;
    const box = fieldBox(field);
    if (box && typeof document.createElement === 'function') {
      let node = $(errId(field));
      if (!node) {
        node = document.createElement('p');
        node.id = errId(field);
        node.className = 'hd-field-error';
        const anchor = box.querySelector('.hd-city-wrap, .hd-selects');
        if (anchor) box.insertBefore(node, anchor); else box.appendChild(node);
      }
      node.textContent = message;
      node.hidden = false;
      box.classList.add('has-error');
    }
    for (const n of FIELD_INPUTS[field] || []) {
      const input = el(n);
      if (!input || typeof input.setAttribute !== 'function') continue;
      input.setAttribute('aria-invalid', 'true');
      setDescribedBy(input, errId(field), true);
    }
    notifyErrors();
  }
  function clearFieldError(field) {
    if (!(field in state.errors)) return;
    delete state.errors[field];
    const node = $(errId(field));
    if (node) { node.hidden = true; node.textContent = ''; }
    fieldBox(field)?.classList.remove('has-error');
    for (const n of FIELD_INPUTS[field] || []) {
      const input = el(n);
      if (!input || typeof input.removeAttribute !== 'function') continue;
      input.removeAttribute('aria-invalid');
      setDescribedBy(input, errId(field), false);
    }
    notifyErrors();
  }
  function clearAllErrors() { Object.keys(state.errors).forEach(clearFieldError); }

  // 送出失敗：把出錯欄位捲進畫面並聚焦。合盤頁手機版是左右滑動的兩張卡，先把出錯那張滑進來。
  function focusField(field) {
    const target = el(FIELD_INPUTS[field]?.[0]);
    if (!target || typeof target.focus !== 'function') return;
    const card = target.closest?.('.hd-form-card');
    const slider = card?.closest?.('.hdc-wizard');
    if (slider && slider.scrollWidth > slider.clientWidth) {
      slider.scrollLeft += card.getBoundingClientRect().left - slider.getBoundingClientRect().left;
    }
    (fieldBox(field) || target).scrollIntoView?.({ block: 'start', inline: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    try { target.focus({ preventScroll: true }); } catch (_) { target.focus(); }
    if (field === 'birthplace') openSuggestions();
  }

  function refreshDays() {
    const yEl = el('year'), mEl = el('month'), dEl = el('day');
    if (!yEl || !mEl || !dEl) return;
    const y = +yEl.value;
    const m = +mEl.value;
    const prev = +dEl.value || 1;
    const max = daysInMonth(y, m);
    fillSelect(dEl, range(1, max).map((d) => ({ v: d, t: d })));
    dEl.value = Math.min(prev, max);
  }

  function initCitySearch() {
    const input = el('city-search');
    const list = el('city-list');
    if (!input || !list) return;
    let activeIdx = -1;
    let results = [];
    const quickButtons = [...document.querySelectorAll(`[data-hd-city-for="${prefix}"]`)];

    const close = () => { list.classList.remove('is-open'); activeIdx = -1; };
    const clearQuick = () => quickButtons.forEach((button) => {
      button.classList.remove('is-active');
      button.setAttribute('aria-pressed', 'false');
    });
    const render = () => {
      if (!results.length) { close(); return; }
      list.innerHTML = results.map((c, i) =>
        `<div class="hd-city-item${i === activeIdx ? ' is-active' : ''}" data-idx="${i}" role="option">
          <span>${c.zh}<span style="color:var(--c-muted);font-size:0.8rem;"> ${c.en}</span></span>
          <span class="hd-city-group">${c.group}</span></div>`).join('');
      list.classList.add('is-open');
    };
    const pick = (c, quickButton = null) => {
      state.tz = c.tz; state.cityLabel = c.zh;
      input.value = c.zh;
      clearQuick();
      if (quickButton) {
        quickButton.classList.add('is-active');
        quickButton.setAttribute('aria-pressed', 'true');
      }
      close();
      clearFieldError('birthplace');
    };
    // 送出失敗後聚焦地點欄時，把目前字串的候選清單直接打開，點一下就能修好
    openSuggestions = () => {
      results = searchCities(input.value);
      activeIdx = -1;
      render();
    };

    input.addEventListener('input', () => {
      state.tz = null; // 重新輸入即清除已選
      state.cityLabel = null;
      clearQuick();
      results = searchCities(input.value);
      activeIdx = -1;
      render();
      // 修正中：已經打字（原本是空白）或打的字已能對到城市，錯誤提示立刻收起
      const err = state.errors.birthplace;
      if (err && ((err === 'required' && input.value.trim()) || matchCity(input.value))) clearFieldError('birthplace');
    });
    // 鍵盤 Tab 離開（或點別處）時關掉清單，免得它蓋住下面的按鈕；延遲一拍，讓清單的點選先完成
    input.addEventListener('focusout', () => {
      setTimeout(() => { if (document.activeElement !== input) close(); }, 0);
    });
    // 不在離開欄位時自動帶入：訪客可能正要改用「手動時區」，提早帶入會蓋掉他的選擇；
    // 自動帶入只在送出時做（resolveTz：已點選 → 手動時區 → 打的字），順序才對。
    input.addEventListener('keydown', (e) => {
      if (!list.classList.contains('is-open')) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, results.length - 1); render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); render(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIdx >= 0) pick(results[activeIdx]);
        else { const m = matchCity(input.value); if (m) pick(m); }
      }
      else if (e.key === 'Escape') close();
    });
    list.addEventListener('mousedown', (e) => {
      e.preventDefault(); // 點清單（含拖捲軸）時焦點留在輸入框，不觸發下面的 focusout 關清單
      const item = e.target.closest('.hd-city-item');
      if (item) pick(results[+item.dataset.idx]);
    });
    quickButtons.forEach((button) => button.addEventListener('click', () => {
      const city = searchCities(button.dataset.cityQuery || '', 1)[0];
      if (!city) return;
      pick(city, button);
      gtag('event', 'hd_city_quick_pick', { form: prefix === 'hd' ? 'single' : 'relationship' });
    }));
    document.addEventListener('click', (e) => { if (!e.target.closest('.hd-city-wrap')) close(); });
  }

  function init() {
    fillSelect(el('year'), range(1900, 2100).reverse().map((y) => ({ v: y, t: y })));
    fillSelect(el('month'), range(1, 12).map((m) => ({ v: m, t: m })));
    fillSelect(el('hour'), range(0, 23).map((h) => ({ v: h, t: String(h).padStart(2, '0') })));
    fillSelect(el('minute'), range(0, 59).map((m) => ({ v: m, t: String(m).padStart(2, '0') })));
    setVal(eid('year'), 1990);
    setVal(eid('month'), 1);
    setVal(eid('hour'), 12);
    setVal(eid('minute'), 0);
    refreshDays();
    on(eid('year'), 'change', refreshDays);
    on(eid('month'), 'change', refreshDays);
    for (const n of FIELD_INPUTS.birth_date) on(eid(n), 'change', () => clearFieldError('birth_date'));
    for (const n of FIELD_INPUTS.birth_time) on(eid(n), 'change', () => clearFieldError('birth_time'));
    on(eid('manual-tz'), 'change', (e) => { if (e.target.value !== '') clearFieldError('birthplace'); });

    // 預設「不指定」：選單和稱呼／時間誤差同在一個折疊區，不能用「有展開」判斷要不要採用
    fillSelect(el('manual-tz'), [{ v: '', t: '不指定（依出生地點）' }, ...MANUAL_OFFSETS.map((o) => ({ v: o, t: offsetLabel(o) }))]);
    setVal(eid('manual-tz'), '');

    // 未知時間：停用時分（固定正午取樣由引擎層處理）
    on(eid('unknown-time'), 'change', (e) => {
      const dis = e.target.checked;
      const h = el('hour'); if (h) h.disabled = dis;
      const mi = el('minute'); if (mi) mi.disabled = dis;
      const uncertainty = el('uncertainty'); if (uncertainty) uncertainty.disabled = dis;
      if (dis) clearFieldError('birth_time');
    });

    initCitySearch();
  }

  function readInput() {
    const v = (n) => +(el(n)?.value || 0);
    return { year: v('year'), month: v('month'), day: v('day'), hour: v('hour'), minute: v('minute') };
  }

  function resolveTz() {
    if (state.tz) return state.tz;
    // 城市未選但手動指定了時區
    const manual = el('manual-tz')?.value;
    if (manual !== undefined && manual !== '') return { offsetMinutes: +manual };
    // 打了字但沒點清單：能明確對到城市（或候選全同時區）就自動帶入
    const input = el('city-search');
    const typed = matchCity(input?.value || '');
    if (typed) {
      state.tz = typed.tz; state.cityLabel = typed.zh;
      input.value = typed.zh;
      el('city-list')?.classList.remove('is-open');
      return state.tz;
    }
    return null;
  }

  function isUnknownTime() { return !!el('unknown-time')?.checked; }
  function cityText() { return el('city-search')?.value || ''; }
  function uncertaintyMinutes() { return +(el('uncertainty')?.value || 0); }

  // 程式化帶入（hash 預填／sessionStorage 帶入）：日期時間直設選單、tz 設 IANA 字串或手動偏移
  function setDate(y, mo, d) { setVal(eid('year'), y); setVal(eid('month'), mo); refreshDays(); setVal(eid('day'), d); }
  function setTime(h, mi) { setVal(eid('hour'), h); setVal(eid('minute'), mi); }
  function setCity(tz, label) {
    state.tz = tz; state.cityLabel = label || null;
    const inp = el('city-search'); if (inp && label) inp.value = label;
    clearFieldError('birthplace');
  }
  function setManualOffset(o) {
    const details = el('manual-tz')?.closest('details');
    if (details) details.open = true;
    setVal(eid('manual-tz'), o);
    clearFieldError('birthplace');
  }
  function setUnknownTime(b) {
    const cb = el('unknown-time');
    if (!cb) return;
    cb.checked = !!b;
    cb.dispatchEvent(new Event('change'));
  }

  return {
    init, readInput, resolveTz, isUnknownTime, uncertaintyMinutes, cityText,
    setDate, setTime, setCity, setManualOffset, setUnknownTime,
    showFieldError, clearFieldError, clearAllErrors, focusField,
    get errorFields() { return Object.keys(state.errors); },
    get tz() { return state.tz; },
    set tz(v) { state.tz = v; },
    get cityLabel() { return state.cityLabel; },
  };
}
