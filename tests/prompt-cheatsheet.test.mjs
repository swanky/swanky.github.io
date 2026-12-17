import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { compose } from '../assets/js/prompt-compose.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const classics = parseYamlSequence(read('_data/prompt_classics.yml'));
const scenarios = parseYamlSequence(read('_data/prompt_tasks.yml'));
const page = read('education/ai/prompt-cheatsheet/index.html');
const column = read('_posts/2026-12-12-ai-prompt-intj.md');
const levels = ['fast', 'auto', 'deep'];
const models = ['any', 'gpt', 'literal', 'claude', 'gemini'];

// 與頁面相同，切開後第 0 段是前言，來源編號從 1 起算。
const sections = column.split('<section class="ip-prompt">');
const originals = classics.map(task => ({
  ...task,
  text: sections[task.source]?.split('</section>')[0].match(/<p>(.*?)<\/p>/s)?.[1].trim(),
}));
const tasks = [...originals, ...scenarios];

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

test('原文與新增情境的識別碼不重複，範例及三種用量的文字齊全', () => {
  assert.ok(scenarios.length >= 9);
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

test('不限模型、一般用量、未填任務時，逐字保留原句', () => {
  for (const task of tasks) assert.equal(compose(task, 'any', 'auto', ''), task.text, task.id);
});

test('切換模型及用量會改變提示詞，保留多行任務和該用量的指示', () => {
  for (const model of models) assert.ok(page.includes(`value="${model}"`), model);
  for (const level of levels) {
    assert.ok(page.includes(`data-level="${level}"`), level);
    for (const task of tasks) {
      const brief = `請保留「甲 & 乙」的原話。\n${task.example}`;
      const outputs = new Set();
      for (const model of models) {
        const label = `${task.id} / ${model} / ${level}`;
        const output = compose(task, model, level, brief);
        assert.ok(output.includes(brief), `${label} 漏掉使用者的任務`);
        assert.ok(output.includes(level === 'fast' ? task.quick : task.text), `${label} 缺提示詞本文`);
        assert.equal(output.includes(task.check), level === 'deep', `${label} 查驗方法與用量不符`);
        outputs.add(output);
      }
      assert.equal(outputs.size, models.length, `${task.id} / ${level} 有模型輸出相同`);
    }
  }
});
