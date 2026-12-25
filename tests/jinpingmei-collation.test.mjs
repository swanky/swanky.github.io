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
  assert.deepEqual([pairs.reduce((s, p) => s + +p[3], 0), pairs.reduce((s, p) => s + +p[4], 0), pairs.length], head);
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
