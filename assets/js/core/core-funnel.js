// 把工具算出的結果先寫進洽詢表單的內容欄（/contact/?from=<position>）。只留在這個分頁，不放進網址。
export function saveBrief(position, text) {
  try { sessionStorage.setItem('brief:' + position, text); } catch (_) { /* 存不了就讓訪客自己寫 */ }
}

// 靜態 ES module 也能由 Node 載入。到組信時才讀取 Jekyll 寫進頁面的公開信箱。
export function contactEmail(root = document) {
  const email = root.querySelector('meta[name="site-contact"]')?.content;
  if (!email) throw new Error('Missing site-contact');
  return email;
}

export function inquiryMailto(subject, body, root) {
  const href = 'mailto:' + contactEmail(root) + '?subject=' + encodeURIComponent(subject);
  return body === undefined ? href : href + '&body=' + encodeURIComponent(body);
}
