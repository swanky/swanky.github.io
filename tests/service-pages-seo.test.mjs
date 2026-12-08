// service-pages-seo.test.mjs — 付費服務頁的搜尋護欄（2026-11-03，issue swanky/rwa#22 P1／P5）。
// 每個服務頁都要輸出結構化資料（Service，或課程頁用 Course），也要有 last_modified_at 讓 sitemap 帶 lastmod。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const SERVICE_PAGES = [
  'photography/commercial-works.html',
  'photography/personal-photobook.html',
  'technical/ai-agent-consulting/index.html',
  'technical/web3-consulting/index.html',
  'technical/ai-visual-production/index.html',
  'enterprise/index.html',
  'education/modeling/index.html', // 課程頁：用 Course，不另加 Service（見 _includes/service-jsonld.html 註解）
];

const frontMatterOf = (path) => {
  const src = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  return src.match(/^---\n([\s\S]*?)\n---/)[1];
};

for (const path of SERVICE_PAGES) {
  test(`${path}：有 Service 或 Course 結構化資料，且只有一種`, () => {
    const fm = frontMatterOf(path);
    const hasService = /^service_name: \S/m.test(fm);
    const hasCourse = /^course_name: \S/m.test(fm);
    assert.ok(hasService !== hasCourse, '要剛好擇一：service_name 或 course_name');
    assert.match(fm, /^layout: (home|page)$/m, 'service-jsonld／course-jsonld 只由 home、page layout 引入');
  });

  test(`${path}：有 last_modified_at（sitemap lastmod）`, () => {
    assert.match(frontMatterOf(path), /^last_modified_at: \d{4}-\d{2}-\d{2}$/m);
  });
}

test('home／page layout 都引入 Service 結構化資料', () => {
  for (const layout of ['home', 'page']) {
    const src = readFileSync(new URL(`../_layouts/${layout}.html`, import.meta.url), 'utf8');
    assert.match(src, /\{% include service-jsonld\.html %\}/);
  }
});

test('委託攝影頁 FAQ 與 FAQPage 共用一份，且不出現未核定的條款', () => {
  const path = 'photography/commercial-works.html';
  const src = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const fm = frontMatterOf(path);
  assert.ok([...fm.matchAll(/^  - q: /gm)].length >= 5);
  assert.match(src, /\{% for item in page\.faq %\}/);
  assert.match(src, /\{% include faq-jsonld\.html faq=page\.faq %\}/);
  // 地點、交通費、訂金、價格數字、交付張數或天數都沒有核定（rwa#22 P2），別從模特兒課複製條款過來
  const faqText = fm.split(/^faq:$/m)[1];
  assert.doesNotMatch(faqText, /NT\$|新台幣|\d+\s*元|訂金|雙北|台北|交通|\d+\s*張|\d+\s*(天|週)內交/);
});

test('寫真書委託頁：洽詢一律連回委託頁，不放表單、信箱或價格（2026-11-13）', () => {
  const path = 'photography/personal-photobook.html';
  const src = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  // 委託的聯絡入口只放在委託頁（站主規則）
  assert.doesNotMatch(src, /\/contact\/|mailto:|contact-fallback|site\.email/);
  assert.match(src, /\/photography\/commercial-works\/#contact/);
  assert.match(src, /\{% include faq-jsonld\.html faq=page\.faq %\}/);
  // 方案、價格、張數、頁數、交件天數都還沒核定
  assert.doesNotMatch(src, /NT\$|新台幣|\d+\s*元|訂金|\d+\s*張精修|\d+\s*頁|\d+\s*(天|週)內交/);
});
