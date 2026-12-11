// hd-form-validate.js — 出生資料表單的驗證規則、白話錯誤訊息與 GA 參數（純函式、不碰 DOM）。
// 單人頁（hd-ui.js）與合盤頁（hd-composite-ui.js）共用；DOM 呈現在 hd-form.js。
//
// GA 隱私紅線：validationEventParams 只回傳本檔列舉的固定字串與計數，
// 絕不帶入使用者輸入（日期、時間、城市字串都不行）——錯誤訊息裡的城市字只顯示在畫面上。

export const ERROR_FIELDS = ['birth_date', 'birth_time', 'birthplace'];
export const ERROR_TYPES = ['required', 'unmatched', 'invalid', 'calc_failed'];

export const FIELD_LABELS = {
  birth_date: '出生日期',
  birth_time: '出生時間',
  birthplace: '出生地點',
};

function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
const isInt = (n) => Number.isInteger(n);

// 回傳錯誤陣列（依畫面由上到下：日期 → 時間 → 地點），沒錯回傳 []。
// input：{ year, month, day, hour, minute }（數字）；tzResolved：resolveTz() 的結果；cityText：地點欄原文。
export function validateBirthInput({ input = {}, unknownTime = false, tzResolved = null, cityText = '' } = {}) {
  const errors = [];
  const { year, month, day, hour, minute } = input;
  if (!year || !month || !day) {
    errors.push({ field: 'birth_date', type: 'required' });
  } else if (!isInt(year) || year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    errors.push({ field: 'birth_date', type: 'invalid' });
  }
  if (!unknownTime && (!isInt(hour) || hour < 0 || hour > 23 || !isInt(minute) || minute < 0 || minute > 59)) {
    errors.push({ field: 'birth_time', type: 'invalid' });
  }
  if (!tzResolved) {
    errors.push({ field: 'birthplace', type: String(cityText || '').trim() ? 'unmatched' : 'required' });
  }
  return errors;
}

// 畫面上的白話訊息（說清楚怎麼改）。typed＝訪客打的地點字（只上畫面、用 textContent 寫入）；
// manualHint／unknownHint＝該頁「手動時區」折疊區與「時間不確定」選項的名稱（單人頁、合盤頁不同）。
export function errorMessage(err, { typed = '', manualHint = '更多選項', unknownHint = '不確定出生時間', calcMessage = '' } = {}) {
  const t = String(typed || '').trim();
  const shown = t.length > 20 ? `${t.slice(0, 20)}…` : t;
  switch (`${err.field}:${err.type}`) {
    case 'birthplace:required':
      return `請輸入出生城市，再從跳出來的清單點一下。找不到的話，可以打開「${manualHint}」直接選時區。`;
    case 'birthplace:unmatched':
      return `清單裡找不到「${shown}」。請改打城市名稱（例如：台北、Tokyo），再從清單點選；清單沒有的話，選同一個國家的大城市，或打開「${manualHint}」直接選時區。`;
    case 'birth_date:required':
    case 'birth_date:invalid':
      return '請選擇完整的出生年、月、日。';
    case 'birth_time:invalid':
      return `請選擇出生的「時」和「分」；不確定時間的話，勾選下方的「${unknownHint}」就好。`;
    case 'birth_date:calc_failed':
      return calcMessage || '這個日期暫時算不出來，請確認出生年份在 1900–2100 年之間後再試一次。';
    default:
      return '這一欄需要再確認一下。';
  }
}

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

// 一次送出有多個錯誤時的記法：每次送出失敗只送「一筆」事件，
//   error_field／error_type＝畫面上第一個錯誤（也是會被自動捲動、聚焦的那一欄），
//   error_count＝這次送出總共幾個錯誤欄位，attempt＝這次開頁以來第幾次送出失敗（看是否反覆卡住）。
// 合盤頁另帶 error_person（a／b＝第一個錯誤屬於哪一方）。
// 舊參數 field／reason 照舊保留（birthplace＋empty／unmatched），既有報表不斷線。
export function validationEventParams(errors, { attempt = 1, person = null } = {}) {
  const first = errors && errors[0];
  if (!first) return null;
  const errorField = pick(first.field, ERROR_FIELDS, 'other');
  const errorType = pick(first.type, ERROR_TYPES, 'other');
  const params = {
    error_field: errorField,
    error_type: errorType,
    error_count: Math.min(errors.length, 99),
    attempt: Math.max(1, Math.min(Math.floor(+attempt) || 1, 99)),
    field: errorField,
    reason: errorField === 'birthplace' ? (errorType === 'unmatched' ? 'unmatched' : 'empty') : errorType,
  };
  if (person === 'a' || person === 'b') params.error_person = person;
  return params;
}
