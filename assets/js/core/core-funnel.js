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
