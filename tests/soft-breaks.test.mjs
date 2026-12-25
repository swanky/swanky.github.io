import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { LIMIT, SOFT_BREAK, withSoftBreaks } from '../tools/lib/soft-breaks.mjs';
import { chapterWithSoftBreaks } from '../tools/apply_soft_breaks.mjs';

const size = (s) => (s.replace(/<[^>]+>/g, '').match(/[㐀-鿿\u{20000}-\u{3ffff}]/gu) || []).length;
const plain = (s) => s.split(SOFT_BREAK).join('');

const chapters = ['_jinpingmei', '_books'].flatMap((dir) => readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => join(dir, f)));

test('換行只切在句尾：拿掉標記就是原來那一段，切兩次和切一次一樣', () => {
  const long = `話說賈母${'與眾人說了一回閒話，又問了幾件家常。'.repeat(40)}次日，王夫人道：「${'我也這麼想著，只是還沒和老太太說。'.repeat(20)}」`;
  const cut = withSoftBreaks(long);
  assert.ok(cut.includes(SOFT_BREAK), '長段落應該要切');
  assert.equal(plain(cut), long);
  assert.equal(withSoftBreaks(cut), cut);
  for (const part of cut.split(SOFT_BREAK).slice(0, -1)) assert.match(part, /[。？！…」』”’）]$/u, part.slice(-12));
  const short = '且說寶玉道：「我知道了。」';
  assert.equal(withSoftBreaks(short), short, '短段落不動');
});

test('全部原文頁：長段落都切過，沒有一塊長到難讀，短的沒有多餘的換行', () => {
  assert.ok(chapters.length > 1200, `只找到 ${chapters.length} 頁`);
  const tooLong = []; const needless = [];
  for (const path of chapters) {
    const html = readFileSync(path, 'utf8');
    for (const m of html.matchAll(/<p id="(p-\d{3}-\d{4})"[^>]*>(.*?)<\/p>/gs)) {
      if (m[2].length < LIMIT) { if (m[2].includes(SOFT_BREAK)) needless.push(`${path} ${m[1]}`); continue; }
      for (const line of m[2].split('<br>')) {
        const parts = line.split(SOFT_BREAK);
        if (parts.length > 1 && size(line) <= LIMIT) needless.push(`${path} ${m[1]}`);
        // 420～500 字之間、整段都是同一個人說話的，可以不切
        for (const p of parts) if (p.length > 500 && size(p) > 500) tooLong.push(`${path} ${m[1]}（一塊 ${size(p)} 字）`);
      }
    }
  }
  assert.deepEqual(tooLong, [], '重跑 import_book_chapters.mjs 或 apply_soft_breaks.mjs');
  assert.deepEqual(needless, []);
});

test('《金瓶梅》兩版的換行標記和現在的正文一致', () => {
  for (const path of chapters.filter((p) => p.startsWith('_jinpingmei'))) {
    const html = readFileSync(path, 'utf8');
    assert.ok(chapterWithSoftBreaks(html) === html, `${path} 正文改過之後要重跑 node tools/apply_soft_breaks.mjs`);
  }
});

test('有換行標記的頁面都有樣式和說明', () => {
  assert.match(readFileSync('assets/css/book-reader.css', 'utf8'), /\.bk-soft\s*\{[^}]*display:\s*block/);
  assert.match(readFileSync('assets/css/jinpingmei.css', 'utf8'), /\.bk-soft\s*\{[^}]*display:\s*block/);
  for (const layout of ['_layouts/book-chapter.html', '_layouts/jinpingmei-chapter.html']) {
    assert.match(readFileSync(layout, 'utf8'), /content contains 'bk-soft'/, layout);
  }
});
