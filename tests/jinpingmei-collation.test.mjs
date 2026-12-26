// 《金瓶梅》校字：說明頁列的字樣要真的在原文裡，改掉的錯字不能再回來，正文不能混進網頁殘留代碼。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const p3 = (n) => String(n).padStart(3, '0');
const FILE = { wanli: (n) => `_jinpingmei/${p3(n)}.html`, chongzhen: (n) => `_jinpingmei/chongzhen-${p3(n)}.html` };
const body = (f) => { const t = read(f); return t.slice(t.indexOf('\n---\n', 4) + 5); };
const strip = (s) => s.replace(/<[^>]+>/g, '');
const yml = read('_data/jinpingmei_collation.yml');
const block = (name) => yml.split(new RegExp(`^${name}:\\n`, 'm'))[1].split(/^\w/m)[0];
const items = (name) => block(name).split(/^  - /m).slice(1).map((b) => Object.fromEntries([...b.matchAll(/(?:^|\n)\s*(\w+): "?([^"\n]*)"?/g)].map((m) => [m[1], m[2]])));
const paragraph = (ed, n, id) => strip(body(FILE[ed](n)).match(new RegExp(`<p id="${id}">([\\s\\S]*?)</p>`))?.[1] ?? '');
const all = Object.fromEntries(['wanli', 'chongzhen'].map((ed) => [ed, Array.from({ length: 101 }, (_, n) => strip(body(FILE[ed](n)))).join('\n')]));

test('校字說明頁的每條刻本字樣：句子在標的段落裡，圖檔在，刻本頁次有填', () => {
  const ev = items('evidence');
  assert.ok(ev.length >= 14, `只讀到 ${ev.length} 條`);
  for (const e of ev) {
    assert.ok(paragraph(e.edition, +e.chapter, e.anchor).includes(e.quote), `${e.img}：第 ${e.chapter} 回 ${e.anchor} 找不到「${e.quote}」`);
    assert.ok(e.quote.includes(e.now), `${e.img}：例句裡沒有「${e.now}」`);
    assert.ok(existsSync(`assets/img/jinpingmei/collation/${e.img}.webp`), `缺圖 ${e.img}`);
    assert.ok(+e.page > 0 && e.file.endsWith('.djvu'), `${e.img} 沒有刻本頁次`);
  }
});

test('原文頁的「看刻本」：句子在段落裡只出現一次，按鈕的字不進原文', () => {
  const seen = new Set();
  for (const e of items('evidence')) {
    const html = body(FILE[e.edition](+e.chapter));
    const open = `<p id="${e.anchor}">`;
    assert.equal(html.split(open).length, 2, `${e.img}：${open} 不是剛好一個`);
    // 版型是在原始標記裡找整句，句子中間不能夾換行標記
    const raw = html.split(open)[1].split('</p>')[0];
    assert.equal(raw.split(e.quote).length, 2, `${e.img}：「${e.quote}」在段落裡不是剛好一次`);
    const key = `${e.edition}-${e.chapter}-${e.anchor}`;
    for (const q of seen) if (q.startsWith(`${key}|`)) assert.ok(!q.split('|')[1].includes(e.quote) && !e.quote.includes(q.split('|')[1]), `${key} 的兩句互相包含`);
    seen.add(`${key}|${e.quote}`);
  }
  const layout = read('_layouts/jinpingmei-chapter.html');
  assert.match(layout, /<button type="button" class="jpm-print"[^>]*><\/button>/);
  assert.match(read('assets/css/jinpingmei-plates.css'), /\.jpm-print::after\{content:"看刻本"\}/);
});

test('意思會跑掉的那些錯字，兩個版本都不再出現', () => {
  for (const m of items('meanings')) {
    assert.ok(paragraph(m.edition, +m.chapter, m.anchor).includes(m.now), `${m.now} 不在第 ${m.chapter} 回 ${m.anchor}`);
    for (const ed of ['wanli', 'chongzhen']) assert.ok(!all[ed].includes(m.was), `${ed} 又出現「${m.was}」`);
  }
  // 12-25 對過刻本改掉的形近錯字，和姓氏、店名這類最容易被程式換錯的字
  for (const w of ['面門慶', '微宗', '傳夥計', '盂玉樓', '自虎', '聯明', '貧曾', '碳火', '袈娑', '一尾鮮血', '家彥', '嘎飯', '唱路', '寶霄宮', '米曲', '彤雪', '朱勉', '專一打磨']) {
    for (const ed of ['wanli', 'chongzhen']) assert.ok(!all[ed].includes(w), `${ed} 又出現「${w}」`);
  }
  for (const w of ['範千戶', '範綱', '種師道', '種師中', '鬱大姐', '灑家店', '周採', '王採', '餘深', '餘制', '醜時', '醜末', '子醜']) {
    for (const ed of ['wanli', 'chongzhen']) assert.ok(!all[ed].includes(w), `${ed} 又出現「${w}」`);
  }
});

test('改了幾處、幾組，和逐組加總一致', () => {
  const pairs = [...yml.matchAll(/\{from: "(.+?)", to: "(.+?)", wanli: (\d+), chongzhen: (\d+)\}/g)];
  const head = yml.match(/changed: \{wanli: (\d+), chongzhen: (\d+), pairs: (\d+)\}/).slice(1).map(Number);
  const once = yml.match(/once: \{wanli: (\d+), chongzhen: (\d+), pairs: (\d+)\}/).slice(1).map(Number);
  assert.deepEqual([pairs.reduce((s, p) => s + +p[3], once[0]), pairs.reduce((s, p) => s + +p[4], once[1]), pairs.length + once[2]], head);
  // 換字、改寫、補字、刪字加起來要等於頁首的總數
  const rows = [...yml.matchAll(/^  (?:wanli|chongzhen): \{total: (\d+), swap: (\d+), rewrite: (\d+), add: (\d+), add_chars: \d+, cut: (\d+)/gm)].map((m) => m.slice(1).map(Number));
  assert.equal(rows.length, 2);
  for (const [total, ...parts] of rows) assert.equal(parts.reduce((a, b) => a + b, 0), total);
  assert.deepEqual(rows.map((r) => r[1]), head.slice(0, 2));
  assert.equal(+yml.match(/^  total: (\d+)/m)[1], rows[0][0] + rows[1][0]);
});

test('照刻本補回、改回的句子還在，刻本自己刻錯的地方沒有照抄', () => {
  const has = [
    ['wanli', 1, '臉上堆下笑'], ['wanli', 6, '王婆也等的久哩'], ['wanli', 24, '六月債兒熱'], ['wanli', 28, '三事兒'],
    ['wanli', 30, '李嬌兒果然問了西門慶'], ['wanli', 31, '薛太監差了家人'], ['wanli', 40, '覆應郎再聚雲情，一時不肯即休'],
    ['wanli', 59, '平昔好貓'], ['wanli', 61, '就使琴童同王經'], ['wanli', 64, '三百七十兩'], ['wanli', 71, '深悲庸主事荒淫'],
    ['wanli', 74, '說鄭金、左順在後邊堂客席前'], ['chongzhen', 9, '如水晶盤內走明珠'],
    ['chongzhen', 78, '約下吳大舅、應伯爵、謝希大、常峙節四位'], ['chongzhen', 100, '雲理守'],
  ];
  for (const [ed, n, s] of has) assert.ok(strip(body(FILE[ed](n))).includes(s), `${ed} 第 ${n} 回少了「${s}」`);
  // 整理稿搬過位置的兩段，已經照刻本搬回來
  const before = (n, a, b) => { const t = strip(body(FILE.wanli(n))); assert.ok(t.includes(a) && t.indexOf(a) < t.indexOf(b), `第 ${n} 回「${a}」應該在「${b}」前面`); };
  before(31, '踹踹門檻兒', '這裏金蓮使性兒不題');
  before(77, '卻說賁四娘子，自從他家長兒', '初九日，西門慶與安郎中');
});

test('正文沒有殘留的整理符號；【】只用來寫打不出來的字和曲牌名', () => {
  const split = items('split').map((s) => s.parts);
  assert.equal(split.length, 18);
  const tunes = ['節節高', '尾聲', '黃鶯兒', '駐雲飛', '朝天子', '梁州序', '集賢賓', '雙聲疊韻', '簇御林', '琥珀貓兒墜', '普天樂'];
  for (const [ed, text] of Object.entries(all)) {
    const odd = text.match(/::|`|［|］|[\uE000-\uF8FF]|[\u{30000}-\u{3FFFF}]|[\u{F0000}-\u{10FFFF}]/u);
    assert.ok(!odd, `${ed}：${text.slice(Math.max(0, (odd?.index ?? 0) - 15), (odd?.index ?? 0) + 15)}`);
    for (const [, s] of text.matchAll(/【([^】]*)】/g)) assert.ok(split.includes(s) || tunes.includes(s), `${ed} 出現沒列在說明頁的【${s}】`);
  }
  for (const s of items('split')) assert.ok(paragraph('wanli', +s.chapter, s.anchor).includes(`【${s.parts}】`), `第 ${s.chapter} 回 ${s.anchor} 找不到【${s.parts}】`);
});

test('原文正文沒有混進網頁原始碼、圖檔標記或電子書版權尾巴', () => {
  const bad = /start=|\d+px\s*\||-\{|zh-hans:|zh-hant:|\{\{|\}\}|\[\[|(?:File|Image):|End of (?:the )?Project Gutenberg|&(?:lt|gt);ref/;
  for (const dir of ['_jinpingmei', '_books']) {
    for (const f of readdirSync(dir)) {
      const text = strip(body(`${dir}/${f}`));
      const hit = text.match(bad);
      assert.ok(!hit, `${dir}/${f}：${text.slice(Math.max(0, (hit?.index ?? 0) - 20), (hit?.index ?? 0) + 30)}`);
    }
  }
});
