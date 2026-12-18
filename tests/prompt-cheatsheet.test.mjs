import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { compose } from '../assets/js/prompt-compose.js';
import { nicknames, roles, rankTasks, shortcuts } from '../assets/js/prompt-library.js';
import { findTasks, uses } from '../assets/js/prompt-situations.js';
import { models, matchesModel, shareKey, modelKey } from '../assets/js/prompt-models.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const classics = parseYamlSequence(read('_data/prompt_classics.yml'));
const scenarios = parseYamlSequence(read('_data/prompt_tasks.yml'));
const page = read('education/ai/prompt-cheatsheet/index.html');
const column = read('_posts/2026-12-12-ai-prompt-intj.md');
const levels = ['fast', 'auto', 'deep'];
const versionPairs = [
  ['astra-6.3', 'astra-6.2'],
  ['opus-5.5', 'opus-5'],
  ['fable-5.2', 'fable-5.1'],
  ['claude', 'sonnet-5'],
];

// 與頁面相同，切開後第 0 段是前言，來源編號從 1 起算。
const sections = column.split('<section class="ip-prompt">');
const originals = classics.map(task => ({
  ...task,
  text: sections[task.source]?.split('</section>')[0].match(/<p>(.*?)<\/p>/s)?.[1].trim(),
}));
const tasks = [...originals, ...scenarios];

test('逐卡連到知識庫問題，無腳本時仍有完整原句與連結', () => {
  const table = page.match(/^wiki_questions:\r?\n((?:  [\w-]+: [\w-]+\r?\n)+)/m)?.[1];
  assert.ok(table);
  const links = new Map([...table.matchAll(/^  ([\w-]+): ([\w-]+)$/gm)].map(([, id, slug]) => [id, slug]));
  assert.equal(links.size, tasks.length);
  for (const { id } of tasks) {
    const slug = links.get(id);
    const question = read('education/ai/wiki/' + slug + '/index.html');
    assert.match(question, /^layout: ai-wiki$/m, id);
    assert.ok(question.includes('permalink: /education/ai/wiki/' + slug + '/'), id);
  }
  assert.match(page, /page\.wiki_questions\[task\.id\]/);
  assert.match(page, /<summary>{{ task.title \| escape }}<\/summary><p>{{ snippet \| escape }}<\/p>\s+{% if issue %}<a href="{{ issue.url \| relative_url }}"/);
});

test('常用順序、最近複製與多關鍵字搜尋各自生效', () => {
  const recent = ['teach-beginners', 'share', 'polish', 'decision-brief'];
  const favorites = new Set(['polish', 'ship']);
  const ordered = rankTasks(tasks, { favorites, recent, role: '不限角色', counts: new Map() })
    .map(t => ({ ...t, keys: t.keywords }));
  const matches = (query, filter = '全部') =>
    findTasks(ordered, { filter, query, favorites, recent }).map(t => t.id);
  assert.deepEqual(matches(''), ordered.map(t => t.id));
  assert.deepEqual(matches('', '最近複製'), recent);
  assert.deepEqual(matches('最神', '最近複製'), ['share']);
  assert.deepEqual(matches('', '收藏'), ['polish', 'ship']);
  assert.deepEqual(matches('', '通用'), ['universal']);
  assert.equal(matches('', '原文').length, 7);
  assert.equal(matches('報價', '原文').length, 0);
  for (const [query, expected] of [
    ['最頂、最神', 'share'], ['沒這張 xyz987', undefined], ['主管 簡報', 'decision-brief'],
    ['提議，會議', 'meeting-actions'], ['LINE 代班', 'line-decline'],
    ['臺灣，改稿', 'taiwan-rewrite'], ['Ｃｏｄｅｘ', 'ship'],
    ['會後追蹤', 'meeting-actions'], ['哪個划算', 'compare-costs']
  ]) assert.equal(matches(query)[0], expected, query);
  for (const [id, nickname] of Object.entries(nicknames)) assert.equal(matches(nickname)[0], id, nickname);
  for (const { id, hint } of tasks) {
    assert.ok(hint && uses[id], id);
    assert.equal(matches(uses[id])[0], id, uses[id]);
  }
});

test('原文七段各引用一次，且每個編號仍指向對應主題', () => {
  assert.match(page, /site\.data\.prompt_classics/);
  assert.match(page, /site\.data\.prompt_tasks/);
  assert.match(page, /originals\[task\.source\]/);
  assert.equal(sections.length - 1, 7);
  assert.deepEqual(classics.map(t => t.source).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7]);
  const topics = {
    surprise: '創意', polish: '挑剔', share: '轉傳', next: '多做一步',
    angles: '通用型', ship: '工程型', edge: '對抗驗證型',
  };
  for (const { id, source } of classics) {
    const heading = sections[source].match(/<h3>(.*?)<\/h3>/s)?.[1];
    assert.ok(heading?.includes(topics[id]), `${id} 對不到原文第 ${source} 段的標題「${heading}」`);
  }
});

test('原文與新增情境的識別碼不重複，範例及三種寫法的文字齊全', () => {
  assert.ok(scenarios.some(task => task.id === 'universal'));
  const seen = new Set();
  for (const task of tasks) {
    assert.match(task.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(!seen.has(task.id), `識別碼重複 ${task.id}`);
    seen.add(task.id);
    for (const key of ['title', 'group', 'keywords', 'hint', 'example', 'text', 'quick', 'check']) {
      assert.ok(typeof task[key] === 'string' && task[key].trim(), `${task.id} 缺少 ${key}`);
    }
    assert.ok(levels.includes(task.level), `${task.id} 的建議用量無效`);
  }
  for (const task of scenarios) assert.equal(task.source, undefined, task.id);
});

test('不限模型、完整、未填任務時，逐字保留專欄原句', () => {
  for (const task of originals) assert.equal(compose(task, 'any', 'auto', ''), task.text, task.id);
});

test('模型選單從版本資料產生，保留既有連結和各版本的使用建議', () => {
  assert.match(page, /<button\b[^>]*\bid=["']pc-model["']/);
  assert.match(page, /<dialog\b[^>]*\bid=["']pc-picker["']/);
  for (const key of ['any', 'gpt', 'gemini', 'literal', 'claude', 'sol-6.2', ...versionPairs.flat()]) {
    assert.ok(Object.hasOwn(models, key), `缺少模型 ${key}`);
  }
  assert.match(models.literal.name, /GPT-4\.1/i);
  assert.match(models.claude.name, /Sonnet\s*5\.5/i);
  for (const [key, model] of Object.entries(models)) {
    assert.ok(model.name?.trim(), `${key} 缺少顯示名`);
    if (model.current !== undefined) assert.equal(typeof model.current, 'boolean', key);
    if (['any', 'gpt', 'gemini'].includes(key)) continue;
    for (const field of ['family', 'provider', 'tip', 'source']) {
      assert.ok(model[field]?.trim(), `${key} 缺少 ${field}`);
    }
  }
});

test('舊分享連結保留原有的提示詞和排列順序', () => {
  const task = originals.find(t => t.id === 'share');
  const goal = '讓讀者能用自己的話推薦給一個人，轉述時仍保留重要條件。';
  const stop = '只交付讀者要看的成品，不要另外附行銷企畫。';
  const { example, text } = task;
  const expected = {
    any: [example, text],
    gpt: [goal, example, text],
    literal: ['【任務和材料】\n' + example, '【具體要求】\n' + text, '【交付標準】\n' + goal],
    claude: [example, text, stop],
    gemini: ['保留我提供的條件，不把推測寫成事實。', '【材料與任務】\n' + example, '【請完成】\n' + text],
  };
  for (const [key, parts] of Object.entries(expected)) {
    assert.equal(compose(task, key, 'auto', example), parts.join('\n\n'), key);
  }
});

test('所有模型和寫法保留多行任務，只有加查核版附查驗方法', () => {
  for (const level of levels) {
    assert.ok(page.includes(`data-level="${level}"`), level);
    for (const task of tasks) {
      const brief = `請保留「甲 & 乙」的原話。\n${task.example}`;
      for (const model of Object.keys(models)) {
        const label = `${task.id} / ${model} / ${level}`;
        const output = compose(task, model, level, brief);
        assert.ok(output.includes(brief), `${label} 漏掉使用者的任務`);
        assert.ok(output.includes(level === 'fast' ? task.quick : task.text), `${label} 缺提示詞本文`);
        assert.equal(output.includes(task.check), level === 'deep', `${label} 查驗方法與用量不符`);
      }
    }
  }
});

test('同系列的主要版本會改變實際複製的內容', () => {
  const task = scenarios.find(t => t.id === 'meeting-actions');
  for (const [newer, older] of versionPairs) {
    const output = key => compose(task, key, 'auto', task.example);
    assert.notEqual(output(newer), output(older), `${newer} 和 ${older} 的提示詞相同`);
  }
});

test('未知的模型和原型上的屬性名稱都使用不限模型的提示詞', () => {
  const task = scenarios[0];
  for (const level of levels) {
    const fallback = compose(task, 'any', level, task.example);
    for (const key of ['unknown-model', '__proto__', 'prototype', 'constructor', 'toString']) {
      assert.equal(compose(task, key, level, task.example), fallback, `${key} / ${level}`);
    }
  }
});

test('模型名、系列與完整型號都可搜尋，每個連結還原正確的版本', () => {
  for (const [id, m] of Object.entries(models)) {
    assert.equal(modelKey(shareKey(id)), id);
    if (!m.provider) continue;
    assert.ok(matchesModel(id, m.name));
    assert.ok(matchesModel(id, m.family));
    assert.equal(new URL(m.source).protocol, 'https:');
  }
  for (const [q, wanted] of [['Claude-Opus-5-5','opus-5.5'], ['DeepSeek-V4.1-Flash-1214','deepseek-flash-1214'],
    ['GPT-6.3 Astra', 'astra-6.3'], ['Astra 6.3', 'astra-6.3'], ['Claude Sonnet 5.5', 'claude'], ['Gemini 4 Carbon','gemini-4-carbon']]) {
    assert.deepEqual(Object.keys(models).filter(k => matchesModel(k, q)), [wanted], q);
  }
});

test('角色推薦和常用捷徑不互相蓋掉，收藏優先，再看複製次數和最近順序', () => {
  const ids = tasks.map(t => t.id);
  assert.deepEqual(Object.keys(nicknames).sort(), [...ids].sort());
  const state = { favorites: new Set(), recent: [], counts: new Map(), role: '不限角色' };
  assert.equal(rankTasks(tasks, state)[0].id, 'universal');
  for (const [role, choices] of Object.entries(roles)) {
    const sorted = rankTasks(tasks, { ...state, role }).map(t => t.id);
    assert.deepEqual(sorted.slice(0, choices.length), choices);
    assert.deepEqual(sorted.sort(), [...ids].sort());
  }
  state.counts.set('edge', 42);
  state.recent.push('polish');
  assert.equal(rankTasks(tasks, state)[0].id, 'edge');
  state.favorites.add('compare-costs');
  assert.equal(rankTasks(tasks, state)[0].id, 'compare-costs');
  state.role = '創作者';
  const top = shortcuts(tasks, state).map(t => t.id);
  assert.ok(top.includes('compare-costs') && top.includes('share'));
  assert.ok(!top.includes('universal') && new Set(top).size === 5);
});

// Requirements that cannot be lost when shortening a task or switching models.
// Match meaning-bearing fragments rather than freezing stylistic choices.
test('每張小抄的交付要求、授權和停損條件跨版本保留', () => {
  const mustKeep = {
    universal: [/限制和例外/, /最重要的一題/, /別替我對外發送或承諾/],
    share: [/前提/, /別誇大|別為了吸睛把話說滿/],
    polish: [/三件事/, /依據/],
    surprise: [/切題|切合主題/, /破綻/],
    next: [/範圍/, /選項/, /哪一步/],
    angles: [/三個不同/, /最多改三輪/, /出處/, /未查證/],
    ship: [/正式環境/, /推送或部署/, /刪資料/, /密碼和金鑰/, /先.{0,5}問我/, /修了三次/, /30 分鐘/, /失敗/, /通過/, /輸出/],
    edge: [/2,000 步/, /40 分鐘/, /測試環境/, /不碰正式環境和真實資料/, /修正|修掉/, /先.{0,5}問我/],
    'taiwan-rewrite': [/繁體中文/, /例外/, /理由或承諾/],
    'meeting-actions': [/待確認/, /提議/, /負責人/],
    'line-decline': [/LINE/, /婉拒/, /只給/],
    'decision-brief': [/一頁/, /代價/, /不做的影響/],
    'verify-quotes': [/不上網/, /逐字相符/, /資料不足/, /修正版/],
    'compare-costs': [/期間/, /價差/, /算式/, /別當成/],
    'teach-beginners': [/等我/, /再公布解答/],
    'clarify-needs': [/兩種/, /提解法/, /等我補充/],
    'reproduce-bug': [/本機/, /待補/, /實測/],
  };
  for (const task of tasks) {
    for (const model of Object.keys(models)) for (const level of levels) {
      const result = compose(task, model, level);
      for (const requirement of mustKeep[task.id]) {
        assert.match(result, requirement, task.id + ' / ' + model + ' / ' + level + ' ' + requirement);
      }
    }
  }
});

test('再好一點讓讀者自己選方向，口語、標點、全半形搜尋仍命中原卡', () => {
  const state = { favorites: new Set(['next']), recent: ['ship'], role: '工程師', counts: new Map([['edge', 99]]) };
  const ordered = rankTasks(tasks, state).map(t => ({ ...t, keys: t.keywords }));
  const hits = (query, filter = '全部') => findTasks(ordered, { query, filter, ...state }).map(t => t.id);
  const directions = ['share', 'polish', 'surprise', 'next'];
  assert.deepEqual(hits('「 再 好 一 點！」'), directions);
  assert.deepEqual(hits('再好一點', '寫作'), ['share', 'surprise']);
  assert.deepEqual(hits('再好一點', '收藏'), ['next']);
  assert.deepEqual(directions.map(id => tasks.find(t => t.id === id).title),
    ['讓人想轉傳', '交出去經得起挑剔', '有驚喜，也站得住腳', '替我多想一步']);
  for (const [query, id] of [
    ['ＡＩ 味太重！', 'taiwan-rewrite'], ['太像 AI', 'taiwan-rewrite'], ['去 AI 腔', 'taiwan-rewrite'],
    ['最頂、最神', 'share'], ['可落地實證', 'polish'], ['會議', 'meeting-actions'], ['AI 說修好了', 'ship'],
    ['工程驗收', 'ship'], ['讓人看完想轉傳', 'share'], ['兼顧細節與創意', 'surprise'], ['多想一步', 'next']
  ]) assert.equal(hits(query)[0], id, query);
  for (const task of tasks) assert.equal(hits(task.title)[0], task.id, task.title);
});

test('17 張公開介紹與讀者核對句各有用途，不進入給 AI 的文字', () => {
  assert.equal(tasks.length, 17);
  for (const key of ['inspect', 'inspect_example', 'intro']) {
    assert.equal(new Set(tasks.map(t => t[key])).size, tasks.length, key);
    for (const task of tasks) {
      assert.ok(task[key]?.trim(), task.id);
      assert.doesNotMatch(task[key], /https?:|utm_|#pick=|[\r\n]/, task.id);
      for (const level of levels) {
        assert.ok(!compose(task, 'any', level, task.example).includes(task[key]), task.id);
      }
    }
  }
  const meeting = tasks.find(t => t.id === 'meeting-actions');
  assert.doesNotMatch(meeting.inspect, /小芸|阿文/);
  assert.match(meeting.inspect_example, /小芸/);
});
