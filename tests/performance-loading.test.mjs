// performance-loading.test.mjs — 2026-12 效能健檢的關鍵行為守門。
// 手機 Lighthouse 實測：gtag.js 與 silk.js（WebGL 背景）在首屏期間佔主執行緒數秒，改成延後載入／延後啟動。
// 這裡守住「延後但不掉資料、不變外觀」：
//   1. gtag() 佇列 stub 一定在，gtag.js 還沒載入時呼叫的事件會進 dataLayer；
//   2. gtag.js 不在 HTML 裡同步出現，而是第一次互動或 load 後才插入；正式網域守門（config）不變；
//   3. 早點擊保護：gtag.js 未就緒時點了追蹤連結，換頁會等 gtag.js 送出；
//   4. silk.js 不在模組載入當下建 WebGL，改為 load＋閒置＋進到視窗附近才掛載；reduce-motion 靜態畫面保留；
//   5. 未使用的 animate.css 不再載入、boxicons 不擋首次繪製；_data/image_dims.json 的寬高與實際圖檔一致。
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { imageSize } from '../tools/build-image-dims.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(path.join(root, p), 'utf8');
const gaId = read('_config.yml').match(/^ga_measurement_id: (G-[A-Z0-9]+)$/m)[1];
const gtagHtml = read('_includes/gtag.html').replaceAll('{{ site.ga_measurement_id }}', gaId);
const inline = [...gtagHtml.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');

// 極簡瀏覽器替身：只模擬 gtag.html 用到的 API。
function fakeBrowser({ hostname = 'swanky.github.io', search = '', readyState = 'loading' } = {}) {
  const listeners = {};
  const docListeners = [];
  const appended = [];
  const timers = [];
  const store = {};
  const win = {
    location: { hostname, search, href: `https://${hostname}/`, origin: `https://${hostname}`, pathname: '/' },
    sessionStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); } },
    addEventListener: (t, fn) => { (listeners[t] ||= []).push(fn); },
    removeEventListener: (t, fn) => { listeners[t] = (listeners[t] || []).filter((f) => f !== fn); },
    setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; },
    URL,
    document: {
      readyState,
      head: { appendChild: (el) => appended.push(el) },
      createElement: (tag) => ({ tag }),
      addEventListener: (t, fn, capture) => docListeners.push({ t, fn, capture }),
    },
  };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(inline, ctx);
  const fire = (t) => (listeners[t] || []).slice().forEach((fn) => fn({ type: t }));
  const runTimers = () => { while (timers.length) timers.shift().fn(); };
  const click = (anchor, onclick) => {
    const ev = { button: 0, defaultPrevented: false, target: { closest: () => anchor }, preventDefault() { this.defaultPrevented = true; } };
    docListeners.filter((l) => l.t === 'click' && l.capture).forEach((l) => l.fn(ev));
    onclick?.();
    docListeners.filter((l) => l.t === 'click' && !l.capture).forEach((l) => l.fn(ev));
    return ev;
  };
  return { win, ctx, appended, fire, runTimers, click };
}

test('gtag.html：inline 程式可解析，stub 在、HTML 裡沒有同步的 gtag.js 標籤', () => {
  assert.doesNotThrow(() => new Function(inline));
  assert.match(inline, /function gtag\(\)\{dataLayer\.push\(arguments\);\}/);
  assert.doesNotMatch(gtagHtml, /<script[^>]*src="https:\/\/www\.googletagmanager\.com/);
  assert.ok(gtagHtml.includes('googletagmanager.com/gtag/js?id=' + gaId));
  assert.match(gtagHtml, /\{% include first-touch\.html %\}/);
});

test('gtag.js 尚未載入時，事件呼叫照樣進 dataLayer；正式網域才 config', () => {
  const b = fakeBrowser();
  assert.equal(b.appended.length, 0, '頁面一開始不該插入 gtag.js');
  vm.runInContext("if (window.gtag) { gtag('event', 'contact_cta_click', { cta_type: 'hero' }); }", b.ctx);
  const cmds = JSON.parse(JSON.stringify(Array.from(b.win.dataLayer, (a) => Array.from(a))));
  assert.deepEqual(cmds.map((c) => c[0]), ['js', 'config', 'event']);
  assert.equal(cmds[1][1], gaId);
  assert.equal(cmds[2][1], 'contact_cta_click');

  const local = fakeBrowser({ hostname: '127.0.0.1' });
  assert.ok(!local.win.dataLayer.some((a) => a[0] === 'config'), '本機不該 config');
  const qa = fakeBrowser({ hostname: '127.0.0.1', search: '?ga_test=1' });
  assert.ok(qa.win.dataLayer.some((a) => a[0] === 'config'), '?ga_test=1 才 config');
});

test('第一次互動就載入 gtag.js，且只插入一次', () => {
  const b = fakeBrowser();
  b.fire('pointerdown');
  b.fire('scroll');
  assert.equal(b.appended.length, 1);
  assert.ok(b.appended[0].src.endsWith('gtag/js?id=' + gaId));
  assert.equal(b.appended[0].async, true);
});

test('沒有互動時，load 後計時到也會載入（不會漏掉 page_view）', () => {
  const b = fakeBrowser();
  b.fire('load');
  assert.equal(b.appended.length, 0, 'load 當下還不載入');
  b.runTimers();
  assert.equal(b.appended.length, 1);
});

test('早點擊保護：gtag.js 未就緒時點追蹤連結，先攔下換頁、gtag.js 載入後才前往', () => {
  const b = fakeBrowser();
  const anchor = { href: 'https://swanky.github.io/contact/?service=general', target: '', hasAttribute: () => false };
  const ev = b.click(anchor, () => vm.runInContext("gtag('event','contact_cta_click',{cta_type:'hero'})", b.ctx));
  assert.equal(ev.defaultPrevented, true);
  assert.equal(b.appended.length, 1, '點擊當下開始載入 gtag.js');
  b.appended[0].onload();
  b.runTimers();
  assert.equal(b.win.location.href, 'https://swanky.github.io/contact/?service=general');

  const plain = fakeBrowser();
  const ev2 = plain.click({ href: 'https://swanky.github.io/story/', target: '', hasAttribute: () => false });
  assert.equal(ev2.defaultPrevented, false, '沒有追蹤事件的連結不攔');
  const newTab = fakeBrowser();
  const ev3 = newTab.click({ href: 'https://www.linkedin.com/', target: '_blank', hasAttribute: () => false },
    () => vm.runInContext("gtag('event','outbound_linkedin_click')", newTab.ctx));
  assert.equal(ev3.defaultPrevented, false, '開新分頁的連結不攔');
});

test('silk.js：延後到 load＋閒置＋進入視窗附近才掛載，reduce-motion 與 ?nogl=1 保留', () => {
  const src = read('assets/js/silk.js');
  assert.doesNotMatch(src, /addEventListener\('DOMContentLoaded'/, '不可在 DOMContentLoaded 就建 WebGL');
  assert.match(src, /requestIdleCallback/);
  assert.match(src, /addEventListener\('load'/);
  assert.match(src, /new IntersectionObserver/);
  assert.match(src, /KHR_parallel_shader_compile/);
  assert.match(src, /prefers-reduced-motion: reduce/);
  assert.match(src, /nogl=1/);
  assert.match(src, /whenIdleAfterLoad\(\(\) => mountWhenNear\(\)\)/);
});

test('animate.css 不再由共用 head 載入（全站沒有用到）', () => {
  assert.doesNotMatch(read('_includes/head.html'), /<link[^>]*animate\.min\.css/);
});

test('boxicons 不擋首次繪製，且無 JS 時仍有 noscript 後備', () => {
  const head = read('_includes/head.html');
  assert.match(head, /boxicons\.min\.css[^>]*media="print" onload="this\.media='all'"/);
  assert.match(head, /<noscript><link[^>]*boxicons\.min\.css/);
});

test('_data/image_dims.json 的寬高與實際圖檔一致', () => {
  const dims = JSON.parse(read('_data/image_dims.json'));
  const entries = Object.entries(dims);
  assert.ok(entries.length > 100);
  for (const [p, [w, h]] of entries) {
    const file = path.join(root, p);
    assert.ok(existsSync(file), `${p} 不存在`);
    assert.deepEqual(imageSize(readFileSync(file), path.extname(p)), [w, h], `${p} 尺寸與 _data/image_dims.json 不符：換過圖請跑 node tools/build-image-dims.mjs`);
  }
});
