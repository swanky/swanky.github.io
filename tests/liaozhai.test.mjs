import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { cleanWikitext } from '../tools/build_liaozhai.mjs';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const { stories } = json('_data/liaozhai.json');
const text = json('_data/liaozhai_text.json');
const guide = json('_data/liaozhai_guide.json');

test('聊齋頁面用的原文與 content/ 逐字相同', () => {
  assert.deepEqual(Object.keys(text), stories.map((s) => s.slug));
  for (const { slug } of stories) {
    const raw = readFileSync(`content/liaozhai/stories/${slug}.txt`, 'utf8').replace(/\r\n/g, '\n');
    assert.equal(text[slug].paragraphs.join('\n\n') + '\n', raw, slug);
    assert.equal(text[slug].sha256, createHash('sha256').update(raw).digest('hex'), slug);
    assert.doesNotMatch(raw, /[{}<>[\]|]/, `${slug} 殘留來源頁標記`);
    assert.ok(existsSync(`liaozhai/${slug}/index.html`), slug);
  }
});

test('聊齋提問的引句與詞語都逐字出自該篇', () => {
  for (const { slug, title } of stories) {
    const g = guide[slug];
    for (const q of g.question.quotes) assert.ok(text[slug].paragraphs.some((p) => p.includes(q)), `${title}：${q}`);
    for (const [w] of g.words) assert.ok(text[slug].paragraphs.some((p) => p.includes(w)), `${title}：原文沒有「${w}」`);
    assert.equal(new Set(g.words.map(([w]) => w)).size, g.words.length);
  }
});

test('聊齋取字規則：異文取第一個，評語與註解不收', () => {
  assert.deepEqual(cleanWikitext('　旦{{另|晚|暮}}<ref>註</ref>，衣{{僻字|𪑦|⿰黑曷}}緋。{{*|〔何評〕妖也。}}\n續行\n\n　次段'),
    ['旦晚，衣𪑦緋。續行', '次段']);
  assert.throws(() => cleanWikitext('{{未知|甲}}'));
});
