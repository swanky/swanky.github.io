// core-prefill.js — 把別頁帶來的生日填進 birth-form／observatory-form 的欄位（人類圖、自我探索首頁 → 各工具）。
// 獨立成檔：訪客若還留著舊版 core-form.js，新頁面也不會因為少了匯出而整段失效。
import { $, setText, show } from './core-dom.js';
import { CITIES } from './core-cities.js';
import { takeBirth, handoffNote } from './core-birth-handoff.js';

// 把別頁帶來的生日填進表單，並說明還缺什麼；沒有可帶的就什麼都不做。只預填，不自動排盤。
// 要在「不確定時辰」的事件掛好之後呼叫，勾選框才會跟著生效。
export function prefillBirth(prefix, { needGender = true } = {}) {
  const b = takeBirth();
  if (!b) return null;
  const set = (n, v) => { const el = $(`${prefix}-${n}`); if (el) el.value = v; };
  set('y', b.year); set('mo', b.month); set('d', b.day); $(`${prefix}-mo`)?.dispatchEvent(new Event('change'));
  const hasTime = b.hour != null;
  if (hasTime) { set('h', b.hour); set('mi', b.minute); }
  const box = $(`${prefix}-time-unknown`);
  const canSkip = !!box && box.offsetParent !== null;
  if (!hasTime && canSkip) { box.checked = true; box.dispatchEvent(new Event('change')); }
  const ci = CITIES.findIndex((c) => c.zh === b.place);
  if (ci >= 0) set('city', ci);
  if (b.name) set('name', b.name);
  setText(`${prefix}-prefill-note`, handoffNote({ hasTime: hasTime || canSkip, hasCity: ci >= 0, needGender }));
  show(`${prefix}-prefill-note`, true);
  return b;
}
