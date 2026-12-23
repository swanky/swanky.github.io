// 單一人物頁：引句逐字、依據段落存在、頁面與資料一一對應
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { loadChapters, guideEdition } from '../tools/check_book_guides.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const books = readdirSync(new URL('../_data/book_people/', import.meta.url)).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));

for (const book of books) {
  const people = JSON.parse(read(`_data/book_people/${book}.json`));
  const chars = JSON.parse(read(`_data/book_characters/${book}.json`));
  const chapters = loadChapters(book, guideEdition(book));
  const para = (p) => chapters.get(Number(p.slice(2, 5)))?.paras.get(p);

  test(`${book} 人物頁：引句逐字出自所附段落，介紹都有依據`, () => {
    for (const [slug, d] of Object.entries(people)) {
      assert.match(d.question, /？$/, `${slug} 的提問要是問句`);
      assert.ok(d.intro.length >= 2 && d.lines.length >= 2, `${slug} 內容太少`);
      for (const i of d.intro) assert.ok(para(i.p), `${slug} 介紹的依據 ${i.p} 不存在`);
      for (const l of d.lines) {
        assert.ok(para(l.p)?.includes(l.quote.replace(/。$/, '')), `${slug} 引句不在 ${l.p}：${l.quote}`);
        assert.ok(l.note.length >= 15, `${slug} 引句沒有白話說明`);
      }
    }
  });

  test(`${book} 人物頁：每人一頁，角色館認得這個人`, () => {
    for (const slug of Object.keys(people)) {
      const c = chars.find((x) => x.slug === slug);
      assert.ok(c, `角色館沒有 ${slug}`);
      const page = read(`${book}/characters/${slug}/index.html`);
      assert.match(page, new RegExp(`^person: ${slug}$`, 'm'));
      assert.match(page, new RegExp(`^permalink: /${book}/characters/${slug}/$`, 'm'));
      assert.match(page, new RegExp(`^title: ${c.name}｜`, 'm'));
      const d = page.match(/^description: (.+)$/m)[1];
      assert.ok(d.length >= 30 && d.length <= 90, `${slug} 的說明長度 ${d.length}`);
      assert.ok(existsSync(new URL(`../assets/img/books/${book}/characters/${c.image}`, import.meta.url)));
    }
    for (const f of readdirSync(new URL(`../${book}/characters/`, import.meta.url), { withFileTypes: true })) {
      if (f.isDirectory()) assert.ok(people[f.name], `${f.name} 有頁面卻沒有資料`);
    }
  });
}

test('人物頁頂欄的「查人物」連回角色館，不連到本頁沒有的位置', () => {
  // section='characters' 會產生 #charlist，那個位置只有角色館有
  const layout = read('_layouts/book-person.html');
  assert.match(layout, /book\/topbar\.html[^%]*section='person'/);
  assert.doesNotMatch(layout, /id="charlist"/);
});
