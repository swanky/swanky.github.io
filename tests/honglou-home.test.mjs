/** 用實際兩版回目、段號、人物別名與脂批校對，不假設兩版分段相同。 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { findEntries } from '../assets/js/honglou-home.js';

const read = path => readFileSync(path, 'utf8');
const data = file => JSON.parse(read('_data/' + file + '.json'));
const readings = data('honglou_readings');
const cast = data('book_characters/honglou');
const people = cast.map(c => [c.name, c.aliases, c.slug]);
const anchors = data('book_anchors/honglou-wikisource-120');
const home = read('_includes/book/honglou-home.html');
const file = (n, alt = false) => '_books/honglou-' + (alt ? 'gengchen-78-' : 'wikisource-120-') + String(n).padStart(3, '0') + '.html';
const original = read(file(3));
const early = read(file(3, true));
const paragraph = (html, id) => html.split('<p id="p-003-' + id + '">')[1]?.split('</p>')[0];
const chapters = Array.from({ length: 120 }, (_, i) => {
  const n = i + 1;
  const main = read(file(n));
  const alt = existsSync(file(n, true)) && read(file(n, true));
  const title = html => html.match(/^couplet: "(.*)"\r?$/m)[1];
  return [n, main.match(/^label: "(.*)"\r?$/m)[1], title(main), file(n), alt && file(n, true),
    anchors['c' + n].map(a => [a.p, a.t]), alt && title(alt)];
});
const find = term => findEntries(chapters, people, term);

test('共用書房外殼保留歷史錨點、頂欄、續讀與分享圖', () => {
  const page = read('honglou/index.html');
  assert.match(page, /layout: book-home/);
  assert.match(page, /home_feature: honglou-home/);
  assert.ok(existsSync(page.match(/^og_image: \/(.+?)\r?$/m)[1]));
  const shell = read('_layouts/book-home.html');
  for (const part of ['head', 'topbar', 'footer']) assert.ok(shell.includes('include book/' + part + '.html'));
  assert.doesNotMatch(home, /<header|<footer|localStorage/);
  for (const id of ['editions', 'lookup']) assert.ok(home.includes('id="' + id + '"'));
  assert.match(home, /data-resume-label/);
  for (const label of ['全部作品', '回主站', '找原文']) assert.ok(read('_includes/book/topbar.html').includes(label));
  assert.match(read('assets/css/book-reader.css'), /\.bk-topbar\s*\{\s*position: sticky;/);
});

test('三組引文與所附側批逐字屬於各自的第三回段落', () => {
  assert.deepEqual(readings.map(r => r.id), ['first-meeting', 'two-answers', 'two-entrances']);
  for (const story of readings) {
    assert.equal(story.lines.length, 2);
    if (story.bridge) assert.ok(paragraph(original, story.lines[0].main).includes(story.bridge));
    for (const line of story.lines) {
      const actor = cast.find(c => c.slug === line.person);
      assert.ok(actor && existsSync('assets/img/books/honglou/characters/' + actor.image));
      assert.ok(paragraph(original, line.main)?.includes(line.quote), line.who);
      const quote = line.earlyQuote || line.quote;
      assert.ok(paragraph(early, line.early)?.includes(quote), line.who);
      const notes = early.split('<!-- annotations:begin p' + line.early)[1].split('<!-- annotations:end')[0].split('<p id=')[0];
      const item = notes.split('id="honglou-003-a' + line.note + '">')[1]?.split('</li>')[0];
      assert.ok(item?.includes('<span class="bk-ann-src">甲戌側批</span><span class="bk-ann-text">' + line.comment + '</span>'), line.note);
      const at = item.match(/class="bk-ann-at">([^<]+)</)[1];
      assert.ok(quote.includes(at), at);
      if (line.at) assert.ok(at.includes(line.at));
    }
  }
  for (const id of ['0021', '0022']) assert.ok(paragraph(original, id));
});

test('回號逐回配對，67、79 起不串版，兩版完整回目都能查到', () => {
  assert.match(home, /early\s*\|\s*where: 'chapter', c.chapter/);
  assert.match(home, /alt\.couplet/);
  for (const row of chapters) {
    const [n, label, title, , alt, scenes, other] = row;
    assert.equal(!!alt, n <= 78 && n !== 67, label);
    assert.ok(scenes.length);
    for (const term of [String(n), label, title, other].filter(Boolean))
      assert.ok(find(term).some(e => e.chapter === row && !e.scene), term);
  }
  for (const [term, n] of [['第六十七回',67],['６８',68],['第一百二十回',120],['一二〇',120]])
    assert.deepEqual(find(term).map(x => x.chapter[0]), [n]);
  assert.equal(find('121').length, 0);
});

test('每個人物的本名和別名皆能返回人物頁，避免用泛稱指認情節', () => {
  for (const person of people) for (const term of [person[0], ...person[1]])
    assert.ok(find(term).some(e => e.person === person), term);
  assert.ok(!find('史湘雲').some(e => e.scene?.[1].includes('雲兒')));
  assert.ok(find('湘雲').some(e => e.person?.[0] === '史湘雲'));
  for (const term of ['林黛玉葬花', '林妹妹葬花', '葬花吟'])
    assert.ok(find(term).some(x => x.chapter[0] === 27 && x.scene?.[0] === 19));
  assert.ok(find('寶黛初見').some(x => x.chapter[0] === 3 && x.scene?.[0] === 23));
});
