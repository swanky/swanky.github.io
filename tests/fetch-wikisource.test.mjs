// 維基文庫原文轉換：標記怎麼取捨、短篇怎麼切、另外分段不動文字
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { addBreaks, sectionOf, wikitextToPlain } from '../tools/fetch_wikisource.mjs';

const plain = (s) => wikitextToPlain(s).text.trim();

test('異文與罕用字取第一個寫法，後人評語、註解不收，看不見的零寬字元拿掉', () => {
  assert.equal(plain('　旦{{另|晚|暮}}<ref>註</ref>，衣{{僻字|𪑦|⿰黑曷}}緋。{{*|〔何評〕妖也。}}'), '旦晚，衣𪑦緋。');
  assert.equal(plain('攀籐{{!|𪮰|左「扌」右「悶」}}葛'), '攀籐𪮰葛');
  assert.equal(plain('嗗{{?|左「口」右「彔」}}'), '嗗□', '來源打不出來的字照來源顯示成 □');
  assert.equal(plain('{{YL|天授三年|692年}}，清河張鎰'), '天授三年，清河張鎰');
  assert.equal(plain('道\u200B士'), '道士');
});

test('排版設定、各地寫法與字圖不會變成正文', () => {
  assert.equal(plain('甲。{{ppoem|start=same-line|end=follow|遂教美女習騎射。}}'), '甲。遂教美女習騎射。');
  assert.equal(plain('{{ppoem|戰罷夜闌心力怯，|start=follow}}'), '戰罷夜闌心力怯，');
  assert.equal(plain('{{gap|4em}}池塘一夜秋風冷'), '池塘一夜秋風冷');
  assert.equal(plain('-{zh:甲;zh-hans:乙;zh-hant:丙;}-丁'), '丙丁');
  assert.equal(plain('古語-{A|云}-，蘆雪-{广}-'), '古語云，蘆雪广');
  assert.match(plain('管你[[File:紅樓夢生字Jiba.png|46px|]]相干'), /^管你〔圖：[^|]+〕相干$/, '留下記號，讓殘留檢查擋下來');
});

test('表頭寫成一行時只取回目，不把其他欄位當成內文；頁尾導覽不收', () => {
  assert.equal(plain('{{Header|title=離魂記|author=陳玄祐|section=|times=唐|notes=}}<onlyinclude>\n甲。\n</onlyinclude>'), '甲。');
  assert.equal(plain('{{header\n| section  = \n| author   = 蔣防\n}}\n乙。'), '乙。');
  assert.equal(plain("{{header\n|section=第七十三回  青龍關飛虎折兵\n|previous=[[../卷072|卷072]]\n}}\n丙。\n\n{{footer|previous=[[../卷072|上一回]]|next=[[../卷074|下一回]]}}"),
    '第七十三回  青龍關飛虎折兵\n\n丙。');
});

test('一頁多篇時照標題切出那一篇，標題帶連結或作者註也認得', () => {
  const page = '==甲==\n一\n===[[謝小娥傳]]　{{*|（李公佐撰）}}===\n二\n===丙===\n三';
  assert.equal(sectionOf(page, '謝小娥傳').trim(), '二');
  assert.equal(sectionOf(page, '丙').trim(), '三');
  assert.equal(sectionOf(page), page);
  assert.throws(() => sectionOf(page, '丁'), /找不到標題/);
});

test('另外分段只加空行，字串要剛好出現一次', () => {
  assert.equal(addBreaks('甲去。乙來。', ['乙來']), '甲去。\n\n乙來。');
  assert.throws(() => addBreaks('甲甲', ['甲']), /出現 2 次/);
  assert.throws(() => addBreaks('甲', ['乙']), /出現 0 次/);
});

test('短篇集的清單、原文檔與索引對得上，分段點就是段落開頭', () => {
  const dirs = readdirSync('content').map((b) => `content/${b}/editions/wikisource`).filter((d) => existsSync(`${d}/sources.json`));
  assert.ok(dirs.length >= 1);
  for (const dir of dirs) {
    const { entries } = JSON.parse(readFileSync(`${dir}/sources.json`, 'utf8'));
    const index = JSON.parse(readFileSync(`${dir}/chapter_index.json`, 'utf8'));
    const list = existsSync(`${dir}/corrections.json`) ? JSON.parse(readFileSync(`${dir}/corrections.json`, 'utf8')).chapters : {};
    // 篇名更正過的（例如「鐘生」→「鍾生」），把更正套到來源的篇名上再比
    const titled = (e) => (list[String(e.chapter).padStart(3, '0')]?.fixes || []).filter(([p]) => p === 1).reduce((t, [, from, to]) => t.replace(from, () => to), e.title);
    assert.deepEqual(index.map((e) => [e.chapter, e.slug, e.heading]), entries.map((e) => [e.chapter, e.slug, titled(e)]), dir);
    assert.equal(new Set(entries.map((e) => e.slug)).size, entries.length);
    for (const [i, e] of entries.entries()) {
      const text = readFileSync(`${dir}/${index[i].path}`, 'utf8').replace(/\r\n/g, '\n');
      assert.equal(createHash('sha256').update(text).digest('hex'), index[i].text_sha256, e.title);
      assert.doesNotMatch(text, /[{}<>[\]|=\u200B]/, `${e.title} 殘留來源頁標記`);
      // 分段點照來源頁的字寫；站上更正過的錯字先還原再比
      const paras = text.split('\n\n');
      const fixes = existsSync(`${dir}/corrections.json`) ? JSON.parse(readFileSync(`${dir}/corrections.json`, 'utf8')).chapters[String(e.chapter).padStart(3, '0')]?.fixes || [] : [];
      for (const [p, from, to] of [...fixes].reverse()) if (to) paras[p - 1] = paras[p - 1].replace(to, () => from);
      const starts = paras.map((p) => p.trim());
      for (const b of e.breaks || []) assert.ok(starts.some((p) => p.startsWith(b)), `${e.title}：${b}`);
    }
  }
});
