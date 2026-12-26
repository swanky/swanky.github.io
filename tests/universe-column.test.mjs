// universe-column.test.mjs — 〈從金木水火土到電，AI 能帶我們走向星際嗎？〉滿版動畫與說明圖動畫的接線檢查。
// 這篇的動畫壞掉時會自己退回靜態圖，頁面上看不出錯，所以在這裡擋：
//   幕名打錯、靜態圖或素材缺檔、同一時間出現兩句字幕、字幕講的船速和畫面上的讀數不同、說明圖改名後對不到動畫。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCENES } from '../assets/js/universe/scenes.js';
import { BEAT, OPEN_LENGTH } from '../assets/js/universe/open.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const SLUG = 'ai-god-universe-control-plane';
const post = read(`_posts/2026-12-26-${SLUG}.md`);
const parts = readdirSync(join(ROOT, '_includes', SLUG)).map((name) => read(`_includes/${SLUG}/${name}`)).join('\n');
const scripts = readdirSync(join(ROOT, 'assets/js/universe')).filter((name) => name.endsWith('.js')).map((name) => [name, read(`assets/js/universe/${name}`)]);

const acts = [...post.matchAll(/<section class="uv-act[^"]*"[^>]*data-act="([\w-]+)" style="--n:([\d.]+)[^"]*"[^>]*>([\s\S]*?)<\/section>/g)].map(([, name, length, body]) => ({
  name, length: Number(length), body,
  still: body.match(/still-([\w-]+)\.webp/)?.[1],
  alt: body.match(/alt="([^"]*)"/)?.[1] ?? '',
  // 會佔住字幕位置的句子：標題和段落；小字說明與船速讀數各有自己的位置
  lines: [...body.matchAll(/<(?:h2|p)((?: [\w-]+="[^"]*")*)>([\s\S]*?)<\/(?:h2|p)>/g)]
    .filter(([, attrs]) => / data-at="/.test(attrs) && !/uv-note|uv-gauge/.test(attrs))
    .map(([, attrs, text]) => {
      const [from, to] = attrs.match(/ data-at="([\d.]+) ([\d.]+)"/).slice(1).map(Number), unit = attrs.includes('data-unit="s"') ? OPEN_LENGTH : 1;
      return { from: from / unit, to: to / unit, text: text.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ') };
    }),
}));

test('每一幕都有程式、靜態圖和替代文字', () => {
  assert.equal(acts.length, 21);
  for (const act of acts) {
    assert.ok(SCENES[act.name], `沒有「${act.name}」這一幕的程式`);
    assert.ok(existsSync(join(ROOT, `assets/img/universe/still-${act.still}.webp`)), `缺靜態圖 still-${act.still}.webp`);
    assert.ok(act.alt.length >= 12, `「${act.name}」的靜態圖要有描述畫面的替代文字`);
  }
  assert.deepEqual(Object.keys(SCENES).filter((name) => !acts.some((act) => act.name === name)), [], '有寫了卻沒放進文章的幕');
});

test('開場的捲動長度和程式裡的節拍一致', () => {
  const open = acts.find((act) => act.name === 'open');
  assert.ok(Math.abs(open.length - (OPEN_LENGTH + 1)) < 0.01, `文章寫 ${open.length}，程式需要 ${OPEN_LENGTH + 1}`);
  assert.equal([...open.body.matchAll(/data-mat="(\d)"/g)].map((m) => m[1]).join(''), '0123456');
  assert.ok(open.lines[0].to * OPEN_LENGTH <= BEAT.first + BEAT.turn, '問句要在第一顆球的字幕出現前收掉');
});

test('同一幕裡不會同時出現兩句字幕', () => {
  for (const act of acts) {
    const lines = [...act.lines].sort((a, b) => a.from - b.from);
    for (const line of lines) assert.ok(line.from < line.to && line.to <= 1, `「${line.text}」的時間寫反或超出範圍`);
    for (let i = 1; i < lines.length; i++) assert.ok(lines[i].from >= lines[i - 1].to, `「${lines[i - 1].text}」還沒收掉，「${lines[i].text}」就出現了`);
  }
});

test('字幕講的船速和畫面上的讀數一樣', () => {
  const flight = acts.find((act) => act.name === 'flight'), fade = 0.045;
  for (const [word, speed] of [['一成光速', 0.1], ['一半光速', 0.5], ['九成光速', 0.9]]) {
    const line = flight.lines.find((l) => l.text.includes(word));
    assert.ok(line, `找不到「${word}」這句字幕`);
    for (const at of [line.from + fade, (line.from + line.to) / 2, line.to - fade]) assert.ok(Math.abs(SCENES.flight.live(at) - speed) <= 0.015, `「${word}」顯示時，讀數是 ${SCENES.flight.live(at)}`);
  }
  assert.equal(SCENES.habitat.live(1), '0.80');
});

test('17 張說明圖都對得到自己的動畫', () => {
  const list = read('assets/js/universe/figs.js').match(/const LIST = \[([\s\S]*?)\n\];/)[1];
  const selectors = [...list.matchAll(/\['([^']+)', (?:play|data)\.(\w+)\]/g)];
  assert.equal(selectors.length, 17);
  for (const [, selector, fn] of selectors) {
    const attr = selector.match(/^\[(data-[\w]+)="([\w-]+)"\]$/), cls = selector.match(/^\.([\w-]+)$/);
    const found = attr ? (post + parts).includes(`${attr[1]}="${attr[2]}"`) : new RegExp(`class="[^"]*\\b${cls[1]}\\b`).test(post + parts);
    assert.ok(found, `文章裡找不到 ${selector}`);
    assert.ok(scripts.some(([name, code]) => name.startsWith('figs-') && code.includes(`export function ${fn}(`)), `沒有 ${fn} 的動畫程式`);
  }
});

test('動畫只用站內的素材，檔案都在', () => {
  for (const [name, code] of scripts) {
    assert.ok(!/https?:\/\/(?!www\.w3\.org)/.test(code), `${name} 不應連到站外`);
    for (const [, file] of code.matchAll(/'([\w-]+\.(?:webp|bin))'/g)) assert.ok(existsSync(join(ROOT, 'assets/img/universe', file)), `${name} 用到的 ${file} 不存在`);
    for (const [, path] of code.matchAll(/\}(\/assets\/img\/[\w./-]+\.(?:jpg|webp))/g)) assert.ok(existsSync(join(ROOT, path)), `${name} 用到的 ${path} 不存在`);
  }
});

test('尊重「減少動態效果」，也留了只看靜態圖的網址參數', () => {
  for (const name of ['main.js', 'figs.js']) {
    const code = scripts.find(([file]) => file === name)[1];
    assert.match(code, /prefers-reduced-motion: reduce/);
    assert.match(code, /args\.has\('still'\)/);
  }
  assert.match(post, /prefers-reduced-motion: reduce/);
});

test('第一幕是內文第一個元素，標題一畫出來就斷對行', () => {
  // universe.css 用 .uv-act:first-child 拿掉第一幕的上邊距。前面多一個元素，整個第一屏會往下掉
  const body = post.slice(post.indexOf('\n---', 4)).replace(/^\s*---\s*/, '').replace(/^\{::nomarkdown\}\s*/, '');
  assert.ok(body.startsWith('<section class="uv-act" data-act="open"'), body.slice(0, 80));
  const title = post.match(/^title: "(.+)"/m)[1], rule = post.match(/\.match\(\/(\^\(.+?\)\$)\/\)/)?.[1];
  assert.ok(rule, '找不到標題斷行的程式');
  assert.deepEqual(title.match(new RegExp(rule))?.slice(1), ['從金木水火土到電，', 'AI 能帶我們', '走向星際嗎？']);
});
