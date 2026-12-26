// core-birth-handoff.js — 工具之間帶入出生資料（同一分頁、同裝置；讀過即清，不進網址、不上傳）。
// 存的是「使用者填的表單值」，不是計算結果；接收頁只預填，仍由使用者確認後自己按下計算。
const KEY = 'swk:birth-handoff';

export function saveBirth(data, storage = globalThis.sessionStorage) {
  try { storage.setItem(KEY, JSON.stringify(data)); return true; } catch (_) { return false; }
}

// 讀出並清除；缺日期或格式不對一律回 null（接收頁維持原本的空白表單）。
export function takeBirth(storage = globalThis.sessionStorage) {
  let d = null;
  try { d = JSON.parse(storage.getItem(KEY) || 'null'); storage.removeItem(KEY); } catch (_) { return null; }
  if (!d || ![d.year, d.month, d.day].every(Number.isInteger)) return null;
  const hasTime = !d.unknownTime && Number.isInteger(d.hour) && Number.isInteger(d.minute);
  return {
    year: d.year, month: d.month, day: d.day,
    hour: hasTime ? d.hour : null, minute: hasTime ? d.minute : null,
    place: typeof d.place === 'string' ? d.place : null,
    name: typeof d.name === 'string' ? d.name : '',
    ...(d.from === 'explore' ? { from: 'explore' } : {}), // 從自我探索首頁帶來；沒寫就是人類圖
  };
}

// 帶入後給使用者看的提示：沒帶到的欄位要講明，不能讓預設值看起來像使用者填的。
export function handoffNote({ hasTime, hasCity, needGender = true }) {
  const missing = [!hasTime && '出生時間', !hasCity && '出生城市', needGender && '性別'].filter(Boolean);
  return `已帶入你剛才填的資料，${missing.length ? `請再選${missing.join('、')}，` : ''}按下面的按鈕就能排盤。`;
}
