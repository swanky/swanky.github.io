// core-funnel.test.mjs — 付費導流共用層的單元測試。
// 重點：CONTACT 格式、inquiryMailto 產生的 mailto href 可 decode 回原始中文 subject/body。
import test from 'node:test';
import assert from 'node:assert/strict';
import { contactEmail, inquiryMailto } from '../../assets/js/core/core-funnel.js';

const CONTACT = 'studio+test@example.org';
const root = { querySelector: selector => selector === 'meta[name="site-contact"]' ? { content: CONTACT } : null };

test('只讀當頁提供的信箱，漏設時不產生空收件人的草稿', () => {
  assert.equal(contactEmail(root), CONTACT);
  assert.throws(() => inquiryMailto('測試', '', { querySelector: () => null }), /site-contact/);
  assert.equal(inquiryMailto('申請', undefined, root), 'mailto:' + CONTACT + '?subject=' + encodeURIComponent('申請'));
});

test('inquiryMailto：href 開頭為 mailto:CONTACT，subject/body 皆已 encodeURIComponent', () => {
  const href = inquiryMailto('主旨', '內文', root);
  assert.equal(href, `mailto:${CONTACT}?subject=${encodeURIComponent('主旨')}&body=${encodeURIComponent('內文')}`);
});

test('inquiryMailto：中文與多行內容 round-trip 回原字串', () => {
  const subject = '深度解卦：乾卦（之卦：坤卦）';
  const body = '嗨 史旺基，我的問題是：\n想要一份深度解卦（爻辭與行動建議）。';
  const href = inquiryMailto(subject, body, root);
  const m = /^mailto:([^?]+)\?subject=([^&]+)&body=(.+)$/.exec(href);
  assert.ok(m, 'href 應符合 mailto:CONTACT?subject=...&body=... 格式');
  assert.equal(m[1], CONTACT);
  assert.equal(decodeURIComponent(m[2]), subject);
  assert.equal(decodeURIComponent(m[3]), body);
});
