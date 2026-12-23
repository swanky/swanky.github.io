import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readClips, writeClip, clipText, bindPicker } from '../assets/js/book-clips.js';

test('鍵盤連選三段只換預覽，Enter 才移動焦點，滑鼠選段可直接操作書摘', () => {
  const picker = { value: '' };
  const seen = [];
  let focused = 0;
  bindPicker(picker, id => seen.push(id), { focus() { focused++; } });
  for (const id of ['0002', '0003', '0004']) {
    picker.onkeydown({ key: 'ArrowDown' });
    picker.value = 'p-003-' + id;
    picker.onchange();
    assert.equal(focused, 0);
  }
  assert.deepEqual(seen, ['p-003-0002', 'p-003-0003', 'p-003-0004']);
  let prevented = false;
  picker.onkeydown({ key: 'Enter', preventDefault() { prevented = true; } });
  assert.ok(prevented);
  assert.equal(focused, 1);
  picker.onpointerdown();
  picker.value = 'p-003-0006';
  picker.onchange();
  assert.equal(focused, 2);
});

function memory() {
  const data = {
    getItem(key) { return this[key] ?? null; },
    setItem(key, value) { this[key] = value; },
    removeItem(key) { delete this[key]; },
  };
  return () => data;
}

const sample = { href: '/shuihu/text/000/#p-000-0002', text: '甲\n乙', source: '《水滸傳》七十回本・楔子', time: 1 };

test('各書各底本保留各自的回目、段落和版本路徑，同段不重複', () => {
  const storage = memory();
  const pages = ['shuihu', 'sanguo', 'xiyou', 'honglou', 'honglou/text/gengchen-78', 'jinpingmei', 'jinpingmei/text/chongzhen'];
  const refs = [...pages.map(page => '/' + (page.includes('/') ? page : page + '/text') + '/001/#p-001-0002'), '/liaozhai/nie-xiaoqian/#p-006-0002'];
  refs.forEach((href, time) => assert.ok(writeClip(storage, { ...sample, href, time })));
  assert.ok(writeClip(storage, { ...sample, href: refs[0], time: 0 }));
  assert.deepEqual(readClips(storage).rows.map(row => row.href), refs.reverse());
  assert.ok(writeClip(storage, { ...sample, href: refs[0] }, true));
  assert.deepEqual(readClips(storage).rows.map(row => row.href), refs.slice(1));
});

test('文字檔附出處與可直達楔子的網址，保留詩行', () => {
  assert.equal(clipText([sample], 'https://swanky.github.io'),
    '《水滸傳》七十回本・楔子・第 2 段\n甲\n乙\nhttps://swanky.github.io/shuihu/text/000/#p-000-0002');
});

test('損壞的書摘、站外連結與回段不符的網址都不影響其他書摘', () => {
  const storage = memory();
  storage().setItem('bk-clip-v1:bad', '{');
  for (const href of ['//elsewhere.example' + sample.href, 'javascript:alert(0)', '/shuihu/text/007/#p-000-0002', '/../../' + sample.href,
    '/liaozhai/006/#p-006-0002', '/liaozhai/nie-xiaoqian/', '/liaozhai/text/#p-006-0002']) {
    assert.equal(writeClip(storage, { ...sample, href }), false);
    storage().setItem('bk-clip-v1:' + href, JSON.stringify({ ...sample, href }));
  }
  assert.ok(writeClip(storage, sample));
  assert.deepEqual(readClips(storage).rows, [sample]);
  assert.ok(readClips(storage).warning);
  assert.equal(storage().getItem('bk-clip-v1:bad'), '{');
});

test('拒絕儲存、空間不足時不回報成功', () => {
  function denied() { throw Error('denied'); }
  assert.ok(readClips(denied).warning);
  assert.equal(writeClip(denied, sample), false);
  assert.equal(writeClip(() => ({ setItem: denied }), sample), false);
});

test('兩個閱讀器的收藏操作都在原文之外，讀者可用鍵盤選段', () => {
  for (const layout of ['book-chapter', 'jinpingmei-chapter']) {
    const page = readFileSync('_layouts/' + layout + '.html', 'utf8');
    assert.match(page, /include book\/clips\.html [^%]*edition=[^%]+%}\s*<article id="chapter-body"/);
  }
  assert.match(readFileSync('_includes/book/clips.html', 'utf8'), /<select [^>]*data-clip-picker/);
});
