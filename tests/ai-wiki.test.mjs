import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { indexEntry, matchEntry, normalize } from '../assets/js/ai-wiki.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const list = folder => readdirSync(new URL('../' + folder, import.meta.url));
const root = 'education/ai/wiki/';
const field = (source, key) => source.match(new RegExp('^' + key + ': (.+)$', 'm'))?.[1];
const pages = list(root).filter(name => name !== 'index.html').map(slug => {
  const source = read(root + slug + '/index.html');
  const name = field(source, 'title');
  const aliases = JSON.parse(field(source, 'aliases'));
  const text = field(source, 'description');
  const topic = field(source, 'topic');
  return { slug, source, aliases, entry: indexEntry({ name, aliases, text, topic }) };
});

// Both YAML tables use a single flow mapping per line. Fail on skipped rows.
const rows = read('_data/ai_wiki_terms.yml').split('\n').filter(row => row.startsWith('- '));
const glossary = new Map(Array.from(read('_data/ai_learn.yml').matchAll(
  /^  - \{ term: (.+?), (?:star: true, )?module: (ai-basics|prompt-writing|skill-tour|coding-agent-basics), chapter: (.+?), text: (.+?), metaphor: /gm
), ([, name, module, chapter, text]) => [name, { module, chapter, text }]));
const terms = rows.map(row => {
  const [, name, id, anchor, aliases] = row.match(/^- \{ term: "([^"]+)", id: "([a-z0-9-]+)", anchor: "([a-z0-9-]+)", aliases: (\[.*?\])/) || [];
  assert.ok(glossary.has(name), row);
  const text = row.match(/summary: "([^"]+)"/)?.[1] || glossary.get(name).text;
  return { name, slug: '#' + id, anchor, entry: indexEntry({ name, aliases: JSON.parse(aliases), text }) };
});

test('every course term has a unique bookmark and a working chapter fragment', () => {
  assert.ok(terms.length >= 76);
  assert.equal(new Set(terms.map(t => t.slug)).size, terms.length);
  assert.deepEqual(new Set(terms.map(t => t.name)), new Set(glossary.keys()));
  for (const { name, anchor, entry } of terms) {
    const { module, chapter } = glossary.get(name);
    const lesson = 'education/ai/learn/' + module + '/' + chapter + '/';
    const source = read(lesson + 'index.html');
    assert.equal(field(source, 'permalink'), '/' + lesson);
    assert.ok(source.includes('id="' + anchor + '"'), name + ' #' + anchor);
    assert.ok(entry.body && entry.keys.length);
  }
});

test('question pages have sources, practice, a related term, and a prompt', () => {
  const tasks = ['tasks', 'classics'].flatMap(group =>
    Array.from(read('_data/prompt_' + group + '.yml').matchAll(/^- id: (.+)$/gm), m => m[1]));
  assert.ok(pages.length >= 12);
  assert.equal(new Set(pages.map(p => field(p.source, 'order'))).size, pages.length);
  for (const { source, slug, aliases } of pages) {
    assert.equal(field(source, 'layout'), 'ai-wiki');
    assert.equal(field(source, 'permalink'), '/' + root + slug + '/');
    assert.match(field(source, 'verified'), /^\d{4}-\d\d-\d\d$/);
    assert.match(field(source, 'source_url'), /^https:\/\//);
    for (const key of ['title', 'description', 'mechanism', 'counter', 'exercise', 'answer', 'source_label']) {
      assert.ok(field(source, key), slug + ' missing ' + key);
    }
    assert.equal(source.split('steps:\n')[1].split('\nexercise:')[0].match(/^  - /gm)?.length, 3);
    assert.ok(aliases.length && aliases.every(a => typeof a === 'string' && a.trim()));
    assert.ok(tasks.includes(field(source, 'task')), slug);
    assert.ok(terms.some(t => t.slug === '#' + field(source, 'term_id')), slug);
    const links = Array.from(source.matchAll(/^    url: \/(.+)$/gm), m => m[1]);
    assert.ok(links.length >= 2);
    for (const link of links) {
      const [path, hash] = link.split('#');
      if (path.startsWith('education/crypto/wiki/')) {
        assert.ok(read('_web3_wiki/' + path.split('/')[3] + '.md'));
      } else if (path.startsWith('technical/')) {
        const post = list('_posts').find(file => file.endsWith('-' + path.split('/')[1] + '.md'));
        const markdown = read('_posts/' + post);
        assert.ok(markdown.includes('{#' + hash + '}') || markdown.includes('id="' + hash + '"'), link);
      } else {
        assert.ok(read(path + 'index.html').includes('id="' + hash + '"'), link);
      }
    }
  }
});

function firstMatch(query) {
  return [...pages, ...terms].map(({ slug, entry }) => [slug, matchEntry(entry, query)])
    .filter(([, score]) => score > 0).sort((a, b) => b[1] - a[1])[0]?.[0];
}

test('direct questions, colloquial aliases, exact terms, and no results', () => {
  for (const [q, expected] of [
    ['聊久了它變笨？', 'context'], ['忘記前面說過的話', 'context'],
    ['skill 沒被用上', 'skill-trigger'], ['工作手冊沒啟動', 'skill-trigger'],
    ['追問三次還是不對？', 'retry'], ['問了三次還不對', 'retry'],
    ['ＴＯＫＥＮ', '#token'], ['大型語言模型', '#llm'], ['上下文視窗', '#context-window'],
    ['SkiLL.md', '#skill'], ['會議 分工表', 'meeting-notes'], ['zxq404000', undefined]
  ]) assert.equal(firstMatch(q), expected, q);
  for (const term of terms) assert.equal(firstMatch(term.name), term.slug, term.name);
  assert.equal(normalize('臺 灣，ＡＩ'), '台灣ai');
  const page = read(root + 'index.html');
  assert.ok(page.includes('/education/crypto/wiki/token/'));
  assert.ok(page.includes('查 Web3 代幣'));
});

test('the questions listed under 卡關時翻這裡 lead to usable answers', () => {
  const expected = new Map([
    ['資料能不能貼', 'private-data'],
    ['答案每次都不一樣', '#temperature'],
    ['聊久了它變笨', 'context'],
    ['Skill 沒被用上', 'skill-trigger'],
    ['AI 查不到系統', 'connect-tools'],
    ['叫它寫 300 字卻寫了 800 字', 'retry'],
    ['追問三次還是不對', 'retry'],
    ['不熟的領域怎麼交辦', '#apprentice'],
    ['一次講不完怎麼辦', '#multi-turn'],
    ['Skill 是什麼', '#skill'],
    ['不知道第一支該寫什麼', '#skill-template'],
    ['寫了但不好用', 'skill-trigger'],
    ['怎麼知道它叫得出來', 'skill-trigger']
  ]);
  for (const [question, slug] of expected) {
    assert.equal(firstMatch(question + '？'), slug, question);
  }
  for (const module of ['ai-basics', 'prompt-writing', 'skill-tour']) {
    const source = read('education/ai/learn/' + module + '/index.html');
    const block = source.split('卡關時翻這裡')[1].split('</div>')[0];
    for (const [, question] of block.matchAll(/label="([^"]+)"/g)) {
      assert.ok(firstMatch(question), question);
    }
  }
});

test('four study paths cover every question, with course pictures, prompts and three-part diagrams', () => {
  const paths = read('_data/ai_wiki_paths.yml').split(/^- id: /m).slice(1);
  const tasks = ['tasks', 'classics'].flatMap(group =>
    Array.from(read('_data/prompt_' + group + '.yml').matchAll(/^- id: (.+)$/gm), m => m[1]));
  const ids = paths.map(p => p.split('\n')[0]);
  assert.ok(ids.length >= 4);
  assert.equal(new Set(ids).size, ids.length);
  const coverage = [];
  for (const path of paths) {
    const route = path.replace(/^  /gm, '');
    assert.ok(tasks.includes(field(route, 'task')));
    for (const key of ['title', 'theme', 'lead', 'alt', 'check']) assert.ok(field(route, key), key);
    const [course, image] = field(route, 'image').split('/');
    assert.ok(list('assets/img/ai-learn/' + course).includes(image + '-768.webp'));
    const units = path.split(/^    - slug: /m).slice(1);
    assert.equal(units.length, 3);
    for (const unit of units) {
      const slug = unit.split('\n')[0];
      coverage.push(slug);
      const body = unit.replace(/^      /gm, '');
      for (const key of ['action', 'concept', 'short', 'detail', 'figure', 'takeaway']) {
        assert.ok(field(body, key), slug + ' missing ' + key);
      }
      const prerequisite = field(body, 'before');
      assert.ok(terms.some(t => t.slug === '#' + prerequisite), prerequisite);
      const stages = [...body.matchAll(/^  - (\[.+\])$/gm)].map(m => JSON.parse(m[1]));
      assert.equal(stages.length, 3, slug);
      for (const labels of stages) {
        assert.equal(labels.length, 3, slug);
        assert.ok(labels.every((label, i) => label.length > 0 && label.length <= (i ? 10 : 8)), slug);
      }
    }
  }
  assert.deepEqual(coverage.sort(), pages.map(p => p.slug).sort());
});

test('each mechanism has a desktop and mobile illustration and keeps its source link', () => {
  const home = read(root + 'index.html');
  const layout = read('_layouts/ai-wiki.html');
  const diagram = read('_includes/ai-wiki-flow.html');
  for (const id of ['paths', 'concepts', 'terms', 'questions']) {
    assert.ok(home.includes('id="' + id + '"') && home.includes('href="#' + id + '"'));
  }
  for (const id of ['action', 'why', 'practice', 'source']) assert.ok(layout.includes('id="' + id + '"'));
  assert.ok(layout.includes('include ai-wiki-flow.html unit=unit'));
  assert.ok(layout.includes('#path-{{ path.id }}'));
  assert.ok(layout.includes('#pick={{ page.task }}'));
  assert.equal(diagram.match(/<svg /g)?.length, 2);
  for (const view of ['wide', 'tall']) {
    assert.ok(diagram.includes('aria-labelledby="aiw-' + view + '-title aiw-' + view + '-desc"'));
  }
  assert.equal(diagram.match(/role="img"/g)?.length, 2);
});
