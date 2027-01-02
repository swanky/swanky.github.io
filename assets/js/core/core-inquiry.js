// core-inquiry.js — 網頁申請表的送出（人類圖單人報告、雙人合盤共用；和 /contact/ 用同一個表單服務）。
// 欄位名稱是表單服務規定的格式，見 /contact/ 的說明。
// 只送呼叫端給的內容：不送網址，分享連結的網址裡可能有生日。
let loading = null;

export function loadForminit() {
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://forminit.com/sdk/v1/forminit.js';
    s.onload = resolve;
    s.onerror = () => { loading = null; s.remove(); reject(new Error('forminit')); };
    document.head.append(s);
  });
  return loading;
}

// 送不出去會丟例外，由呼叫端顯示訊息。trap 是給機器人填的隱藏欄位。
export async function sendInquiry({ formId, email, name, topic, message, trap }) {
  const data = new FormData();
  data.set('fi-sender-email', email);
  if (name) data.set('fi-text-name', name);
  data.set('fi-select-topic', topic);
  data.set('fi-text-message', message);
  data.set('fi-text-from_page', location.pathname);
  try { const from = sessionStorage.getItem('first_touch'); if (from) data.set('fi-text-source', from); } catch (_) { /* 無痕模式讀不到就不帶 */ }
  if (trap) data.set('_gotcha', trap);
  await loadForminit();
  const res = await new window.Forminit().submit(formId, data);
  if (res?.error) throw new Error(res.error.message || 'error');
}
