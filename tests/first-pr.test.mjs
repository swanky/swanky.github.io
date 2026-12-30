// 〈版本控制與自動測試：GitHub 實作〉：頁面上請讀者複製的三個檔要真的能跑，
// 跑出來的字要和頁面上寫的、小模擬印的一樣。改了頁面上的程式或錯誤訊息，這裡會先知道。
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { run } from '../assets/js/first-pr.js';

const html = readFileSync(new URL('../education/software-engineering/learn/first-pull-request/index.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const file = (name) => { const m = html.match(new RegExp(`<span class="ae-copybox__label">${name.replaceAll('.', '\\.')}</span>([\\s\\S]*?)</div>`)); assert.ok(m, `頁面上找不到 ${name}`); return unesc(m[1]).trim() + '\n'; };
const signup = file('signup.py'), exam = file('test_signup.py'), yml = file('.github/workflows/test.yml');
const to40 = (s) => s.replace('29', '39').replace('can_join(30)', 'can_join(40)').replace('第 30 人', '第 40 人').replace('第 31 人', '第 41 人');
const program = (limit, op) => signup.replace('LIMIT = 30', `LIMIT = ${limit}`).replace('count < LIMIT', `count ${op} LIMIT`);

// 2026-12-31 用 Python 3.14 真的跑出來的最後一行
const REAL = {
  '30|30|<': '兩題都對', '30|30|<=': 'AssertionError: 第 31 人也進來了', '30|40|<': 'AssertionError: 第 31 人也進來了', '30|40|<=': 'AssertionError: 第 31 人也進來了',
  '40|30|<': 'AssertionError: 第 40 人報不到', '40|30|<=': 'AssertionError: 第 40 人報不到', '40|40|<': '兩題都對', '40|40|<=': 'AssertionError: 第 41 人也進來了',
};

test('小模擬的八種組合，印的字和真的跑出來的一樣', () => {
  for (const [k, line] of Object.entries(REAL)) { const [t, l, op] = k.split('|'); assert.deepEqual(run(+t, +l, op), { ok: line === '兩題都對', line }, k); }
});

test('頁面上的程式真的跑一次：八種組合的結果和紅叉、綠勾都對得上', (t) => {
  const py = ['python3', 'python'].find((c) => spawnSync(c, ['-c', 'print(1)'], { encoding: 'utf8' }).stdout?.trim() === '1');
  if (!py) return t.skip('這台電腦沒有 Python');
  const dir = mkdtempSync(join(tmpdir(), 'first-pr-'));
  try {
    for (const [k, line] of Object.entries(REAL)) {
      const [q, l, op] = k.split('|'); writeFileSync(join(dir, 'signup.py'), program(l, op)); writeFileSync(join(dir, 'test_signup.py'), q === '40' ? to40(exam) : exam);
      const r = spawnSync(py, ['-B', '-X', 'utf8', 'test_signup.py'], { cwd: dir, encoding: 'utf8' });
      assert.equal((r.stdout + r.stderr).trim().split(/\r?\n/).at(-1), line, k); assert.equal(r.status === 0, line === '兩題都對', `${k} 的結束代碼`);
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('設定檔放對檔名、跑的就是第二個檔', () => {
  assert.match(yml, /^on: push$/m); assert.match(yml, /^ {6}- uses: actions\/checkout@v\d+$/m); assert.match(yml, /^ {6}- run: python3 test_signup\.py$/m); assert.ok(!yml.includes('\t'));
  assert.ok(html.includes('檔名填 <code>.github/workflows/test.yml</code>'));
});

test('步驟裡寫的紅叉訊息和「三行紅、三行綠」，都和程式對得上', () => {
  const steps = html.slice(html.indexOf('class="fp-steps"'), html.indexOf('class="fp-done"'));
  const at = (n) => steps.slice(steps.indexOf(`id="step-${n}"`), n < 8 ? steps.indexOf(`id="step-${n + 1}"`) : undefined);
  assert.ok(at(5).includes(REAL['40|30|<'])); assert.ok(at(8).includes(REAL['40|40|<=']));
  const changed = [[signup, program(40, '<')], [exam, to40(exam)]].map(([a, b]) => a.split('\n').filter((x, i) => x !== b.split('\n')[i]).length);
  assert.deepEqual(changed, [1, 2]); assert.ok(at(7).includes('應該只有兩個檔，三行紅、三行綠'));
});

test('JavaScript 版考題照頁面抄下來也跑得動，考題沒過會停在同一句話', () => {
  const rule = file('signup.mjs'), quiz = file('test_signup.mjs'), dir = mkdtempSync(join(tmpdir(), 'first-pr-js-'));
  const go = (q) => { writeFileSync(join(dir, 'signup.mjs'), rule); writeFileSync(join(dir, 'test_signup.mjs'), q); return spawnSync(process.execPath, ['test_signup.mjs'], { cwd: dir, encoding: 'utf8' }); };
  try {
    const ok = go(quiz); assert.equal(ok.stdout.trim(), '兩題都對'); assert.equal(ok.status, 0);
    const bad = go(quiz.replace('29', '39').replace('第 30 人', '第 40 人')); assert.equal(bad.status, 1); assert.ok(bad.stderr.includes('第 40 人報不到'));
  } finally { rmSync(dir, { recursive: true, force: true }); }
  // 整行換掉會少了前面的空格，設定檔就壞了：頁面只能教人換指令那幾個字
  assert.equal(yml.trim().split('\n').at(-1), '      - run: python3 test_signup.py'); assert.ok(html.includes('<code>python3 test_signup.py</code> 換成 <code>node test_signup.mjs</code>，前面的空格和 <code>- run:</code> 不要動'));
});

test('會騙出綠勾的那份考題：真的印出頁面上那三行，結束代碼卻是 0', (t) => {
  const py = ['python3', 'python'].find((c) => spawnSync(c, ['-c', 'print(1)'], { encoding: 'utf8' }).stdout?.trim() === '1');
  if (!py) return t.skip('這台電腦沒有 Python');
  const shown = unesc(html.match(/跑完印出這三行<\/p><p class="fp-ui__log">([\s\S]*?)<\/p>/)[1]).replace(/<br>/g, '\n').replace(/<[^>]+>/g, '');
  // 2026-12-31 Codex 寫的原樣：用 try 把錯誤接住，再往下跑
  const one = (n, want, say) => `try:\n    assert can_borrow(${n}) is ${want}, "${say}"\n    print("借 ${n} 件通過")\nexcept AssertionError as error:\n    print("未通過", error)\n`;
  const dir = mkdtempSync(join(tmpdir(), 'first-pr-ai-'));
  try {
    writeFileSync(join(dir, 'borrow.py'), unesc(html.match(/def can_borrow\(count\):\n {4}return count &lt; 3/)[0]) + '\n');
    writeFileSync(join(dir, 'test_borrow.py'), 'from borrow import can_borrow\n' + one(2, 'True', '借 2 件應該可以，程式卻拒絕了。') + one(3, 'True', '借 3 件應該可以，程式卻拒絕了。') + one(4, 'False', '借 4 件超過上限，程式卻允許了。'));
    const r = spawnSync(py, ['-B', '-X', 'utf8', 'test_borrow.py'], { cwd: dir, encoding: 'utf8' });
    assert.equal(r.status, 0); assert.deepEqual(r.stdout.trim().split(/\r?\n/), shown.split('\n'));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('考題包成函式、沒有叫它開始考：一個字都沒印，結束代碼也是 0；提示詞有要求印最後一句', (t) => {
  const prompt = html.match(/<div class="ae-copybox" data-copy="複製好了，貼進你的 AI">([\s\S]*?)<\/div>/)[1];
  assert.ok(prompt.includes('打 python3 test_borrow.py 就要真的考完三題') && prompt.includes('最後印一句「三題都過」'));
  const py = ['python3', 'python'].find((c) => spawnSync(c, ['-c', 'print(1)'], { encoding: 'utf8' }).stdout?.trim() === '1');
  if (!py) return t.skip('這台電腦沒有 Python');
  const r = spawnSync(py, ['-B', '-X', 'utf8', '-c', 'can_borrow = lambda count: count < 3\ndef test_three():\n    assert can_borrow(3), "借 3 件借不到"\n'], { encoding: 'utf8' });
  assert.equal(r.status, 0); assert.equal(r.stdout + r.stderr, '');
});

test('每一格要讀者複製的字都有複製按鈕，圖檔也都在', () => {
  const boxes = html.match(/<div class="ae-copybox[^>]*>/g); assert.equal(boxes.length, 8);
  assert.deepEqual(boxes.filter((b) => !b.includes('data-copy=')), [], '沒有 data-copy 就不會長出複製按鈕');
  for (const [, src] of html.matchAll(/'(\/assets\/img\/[^']+)'/g)) assert.ok(existsSync(new URL(`..${src}`, import.meta.url)), `找不到 ${src}`);
});

test('三個檔貼在用得到的那一步：前兩個在第二步，設定檔在第三步', () => {
  const at = (x) => { const k = html.indexOf(x); assert.ok(k > 0, `找不到 ${x}`); return k; };
  assert.ok(at('id="step-2"') < at('id="file-1"') && at('id="file-1"') < at('id="file-2"') && at('id="file-2"') < at('id="step-3"') && at('id="step-3"') < at('id="file-3"') && at('id="file-3"') < at('id="step-4"'));
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `頁內連結 #${id} 沒有對應的段落`);
});

test('程式和考題一起想錯，照樣是綠勾；機器人那份設定檔只多四行', (t) => {
  const bot = unesc(html.match(/test\.yml（機器人）<\/span>([\s\S]*?)<\/div>/)[1]), extra = bot.match(/<mark>([\s\S]*?)<\/mark>/)[1];
  assert.equal(extra.split('\n').length, 4);
  assert.equal(bot.replace(`<mark>${extra}</mark>\n`, '').trim(), yml.trim().replace('test_signup.py', 'test_bot.py'), '拿掉黃底四行，要和第三個檔一樣');
  const py = ['python3', 'python'].find((c) => spawnSync(c, ['-c', 'print(1)'], { encoding: 'utf8' }).stdout?.trim() === '1');
  if (!py) return t.skip('這台電腦沒有 Python');
  const r = spawnSync(py, ['-B', '-X', 'utf8', '-c', 'can_borrow = lambda count: count < 3\nassert can_borrow(2)\nassert not can_borrow(3)\nassert not can_borrow(4)\nprint("三題都過")'], { encoding: 'utf8' });
  assert.equal(r.status, 0); assert.equal(r.stdout.trim(), '三題都過');
});
