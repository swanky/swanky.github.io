import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync('assets/js/book-metrics.js', 'utf8');

function run(origin = 'https://swanky.github.io') {
  const events = []; const on = {}; let observe; let timer;
  const guide = { open: true, addEventListener: (_, f) => { guide.toggle = f; } };
  const last = {};
  const main = { dataset: { readingBook: 'b', readingEdition: 'e', readingChapter: '3' }, querySelector: () => guide, contains: () => true };
  const window = { gtag: (...a) => events.push(a), IntersectionObserver: true };
  vm.runInNewContext(code, {
    window, location: { origin }, clearTimeout: () => { timer = null; }, setTimeout: (f) => { timer = f; },
    IntersectionObserver: class { constructor(f) { observe = f; } observe() {} disconnect() {} },
    document: { visibilityState: 'visible', addEventListener: (n, f) => { on[n] = f; },
      querySelector: (s) => (s === '[data-reading-main]' ? main : null),
      getElementById: () => ({ dataset: { next: '/n/' }, querySelectorAll: () => [last] }) }
  });
  return { events, on, guide, see: (v) => observe([{ isIntersecting: v }]), tick: () => timer && timer() };
}

test('閱讀事件各送一次，帶書、版本與回數', () => {
  const r = run();
  r.guide.toggle(); r.guide.toggle();
  r.see(true); r.see(false); r.tick();
  assert.equal(r.events.length, 1, '快速捲過回末不算讀完');
  r.see(true); r.tick();
  r.on.keydown({ key: 'ArrowRight', target: {} });
  r.on.click({ target: { closest: (s) => (s.startsWith('a[') ? {} : null) } });
  assert.deepEqual(r.events.map((e) => e[1]), ['book_guide_open', 'book_chapter_end', 'book_next_chapter']);
  assert.deepEqual({ ...r.events[0][2] }, { book_id: 'b', book_edition: 'e', book_chapter: '3' });
});

test('點開「看刻本」只送一次，不算換回', () => {
  const r = run();
  const print = { target: { closest: (s) => (s === '.jpm-print' ? {} : null) } };
  r.on.click(print); r.on.click(print);
  assert.deepEqual(r.events.map((e) => e[1]), ['book_print_open']);
});

test('在輸入框按方向鍵不算換回，本機預覽不送事件', () => {
  const r = run();
  r.on.keydown({ key: 'ArrowRight', target: { matches: () => true } });
  assert.equal(r.events.length, 0);
  assert.equal(run('http://127.0.0.1:4000').on.click, undefined);
});
