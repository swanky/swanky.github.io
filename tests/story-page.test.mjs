import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');

const page = read('story/index.html');
const scene = read('assets/js/story/scene.js');
const sceneCss = read('assets/css/story-scene.css');

// 上一版：留在 /story/classic/ 當紀錄與備用
const classic = read('story/classic/index.html');
const css = read('assets/css/story.css');
const js = read('assets/js/story/story.js');
const gl = read('assets/js/story/story-gl.js');
const manifest = JSON.parse(read('assets/js/story/story-manifest.json'));

const jpegDimensions = (path) => {
  const data = readFileSync(join(root, path));
  const sof = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  for (let offset = 2; offset + 8 < data.length;) {
    if (data[offset] !== 0xff) { offset += 1; continue; }
    const marker = data[offset + 1];
    if (sof.has(marker)) return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
    if (marker === 0xd8 || marker === 0xd9) { offset += 2; continue; }
    const length = data.readUInt16BE(offset + 2);
    if (length < 2) break;
    offset += length + 2;
  }
  throw new Error(`${path} 不是可解析的 JPEG`);
};

test('/story/ 與上一版的對外身分、攝影出版說法正確', () => {
  for (const html of [page, classic]) {
    assert.match(html, /^title: 史旺基 Swanky Hsiao｜三個宇宙/m);        // 品牌手冊 §1.1：標題由「史旺基 Swanky Hsiao」開頭
    // 對外可見文案一律「史旺基」領銜、不出現本名；本名只保留在給搜尋引擎看的結構化資料 alternateName（比照首頁慣例）
    const visibleCopy = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
    assert.doesNotMatch(visibleCopy, /蕭宇程/);
    assert.match(html, /"alternateName": \["Swanky Hsiao", "蕭宇程"\]/);
    assert.match(html, /3 本個人作品書、2 本合作出版/);
    assert.doesNotMatch(html, /五本個人攝影作品書/);
    // 會變的數字從資料算，寫死就會過期（上一版曾停在五度得獎、59 篇專欄、七個工具）
    for (const value of ['{{ zh[awards.size] }}度', '{{ columns }}', '{{ tools.size }}']) assert.ok(html.includes(value), `少了 ${value}`);
  }
});

test('景深動畫的模糊層不重複頁面標題', () => {
  assert.equal((page.match(/<h1\b/g) || []).length, 1);
  assert.match(scene, /ghost\.setAttribute\('aria-hidden', 'true'\)/);
  assert.match(scene, /heading\.replaceWith\(copy\)[\s\S]*title\.after\(ghost\)/);
  assert.match(sceneCss, /:is\(h1,\.ghost-name\)/);
});

test('/story/ 五幕、選單與動畫用的段落對得上', () => {
  const list = page.slice(page.indexOf('<ol id="plates">'), page.indexOf('<div id="af"'));
  const kinds = [...list.matchAll(/data-kind="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(kinds)], ['photo', 'ball', 'trio', 'code', 'steps', 'works', 'proof', 'chain', 'deck', 'final']);
  for (const id of ['light', 'code', 'chain', 'developed', 'work']) {
    assert.match(page, new RegExp(`<a href="#${id}">`)); assert.match(page, new RegExp(`id="${id}"`));
  }
  assert.equal((list.match(/<li><h3><b>0\d<\/b>/g) || []).length, 4);   // 四步對四道光圈
  for (const m of list.matchAll(/<li [^>]*data-kind="(?:photo|ball|final)"[^>]*>/g)) assert.match(m[0], /data-focus="\.\d+ \.\d+"/, `${m[0]} 沒寫臉在哪裡`);
});

test('/story/ 用到的圖都在，而且都有替代文字', () => {
  const paths = [...page.matchAll(/\{\{ '(\/assets\/[^']+\.(?:jpe?g|png|webp))'/g)].map((m) => m[1]);
  for (const set of ['uniform', 'clonex']) for (const size of ['', '-s']) paths.push(`/assets/img/story/cards-${set}${size}.webp`);
  assert.ok(paths.length > 20);
  const excluded = read('_config.yml');
  for (const path of paths) { assert.ok(existsSync(join(root, path)), `${path} 不存在`); assert.ok(!excluded.includes(`"${path.slice(1)}"`), `${path} 被 _config.yml 排除，不會上線`); }
  for (const [tag] of page.matchAll(/<img [^>]*>/g)) { assert.match(tag, /alt="[^"]+"/); assert.match(tag, /width="\d+" height="\d+"/); }
});

test('/story/ 沒有動畫也看得到全部內容', () => {
  assert.match(scene, /prefers-reduced-motion: reduce/);
  assert.match(scene, /still\\b/); assert.match(scene, /motion\\b/);
  assert.match(scene, /listen\(canvas, 'webglcontextlost', \(\) => plain\(/);
  // 開機或任何一格畫面出錯都要退回圖文版，不能停在全黑
  assert.match(scene, /try \{ start\(\); \} catch \(e\) \{ plain\(e\); \}/);
  assert.match(scene, /try \{ frame\(now\); \} catch \(e\) \{ plain\(e\); \}/);
  assert.match(scene, /\}\)\(\)\.catch\(\(e\) => \{ if \(!dead\) plain\(e\); \}\);/);
  // 退回圖文版後，操作要一起拆掉：事件一律用 listen()（帶 signal），不直接 addEventListener
  assert.equal((scene.match(/addEventListener\(/g) || []).length, 1);
  // 弱網：9 秒內沒畫出第一格就改圖文版，看的是 ready（真的畫出來了），不是程式有沒有載到
  assert.match(page, /classList\.contains\('ready'\)\) window\.storyPlain\(\)/);
  assert.match(scene, /draw\(\); q = keep; root\.classList\.add\('ready'\)/);
  assert.match(page, /scene\.js'[^>]*onerror="storyPlain\(\)"/);
  assert.match(page, /<noscript><style>/);
  assert.match(sceneCss, /html:not\(\.live\) #plates>li/);
  assert.match(page, /class="skip-link" href="#work"/);
  assert.doesNotMatch(page + scene, /three\.module|cdn\.jsdelivr|unpkg/);
});

// 這三條都是 2026-12-26 用 Safari（WebKit）和 Firefox 實跑抓到的，Chrome 看不出來
test('/story/ 避開 Safari 與 Firefox 的兩個坑，跑不動時會降畫質', () => {
  assert.ok(/getComputedStyle\(stage\)\.position !== 'fixed'[^\n]*\n\s*(?:if \(dead\) return; )?layout\(\);/.test(scene), 'Safari 會在樣式表套用前先跑程式，要等樣式好了才量畫面大小，否則整頁全黑');
  assert.ok(!/smoothstep\(1\.,\s*\.\d/.test(scene), 'smoothstep 上下界不能寫反，規格沒定義結果'); assert.ok(!/pow\(\(r-/.test(scene), 'pow 不能餵負數');
  assert.ok(!/createImageBitmap\([^)]*,[^)]*,[^)]*,/.test(scene), 'Firefox 上傳裁切過的 ImageBitmap 會忽略裁切位置，156 張牌會變成同一張；要先畫到小畫布');
  assert.ok(/^\s*pace\(ms, moving/m.test(scene), 'pace() 要真的有被呼叫（曾被同一行的註解吃掉）');
});

test('上一版不進搜尋，並指回新版', () => {
  assert.match(classic, /^permalink: \/story\/classic\/$/m);
  assert.match(classic, /^sitemap: false$/m);
  assert.match(classic, /<meta name="robots" content="noindex">/);
  assert.match(classic, /<link rel="canonical" href="\{\{ '\/story\/' \| absolute_url \}\}">/);
  assert.match(classic, /class="back-home" href="\{\{ '\/story\/' \| relative_url \}\}"/);
  assert.match(page, /'\/story\/classic\/' \| relative_url/);
});

test('上一版 WebGL 序曲使用三張獨立 16:9 衍生圖', () => {
  const overtures = manifest.items.filter((item) => item.overture);
  assert.equal(overtures.length, 3);
  for (const item of overtures) {
    const path = item.overture.replace(/^\//, '');
    assert.ok(existsSync(join(root, path)), `${item.overture} 不存在`);
    const actual = jpegDimensions(path);
    assert.deepEqual(actual, { width: item.overtureWidth, height: item.overtureHeight });
    const ratio = actual.width / actual.height;
    assert.ok(Math.abs(ratio - 16 / 9) < 0.01, `${item.overture} 不是 16:9`);
    assert.match(classic, new RegExp(item.overture.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('上一版 動態層維持漸進增強與行動裝置安全退回', () => {
  assert.match(css, /\.overture \{ display: none; \}/);
  assert.match(css, /html\.gl-overture \.overture/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(gl, /innerWidth >= 900 && innerHeight <= innerWidth \* 1\.12/);
  assert.match(gl, /innerWidth \/ Math\.max\(1, innerHeight\) <= 2\.2/);
  assert.match(gl, /renderDpr\(w, h, 3000000\)/);
  assert.match(gl, /if \(!safeOverture\(\)\) \{ collapse\(\); return; \}/);
  assert.match(gl, /else suspend\(\)/);
  assert.doesNotMatch(gl, /else \{ act = false; teardown\(\); \}/);
  assert.match(gl, /if \(velocity > \.01\) requestFrame\(\)/);
  assert.match(gl, /uVelocity/);
  assert.match(gl, /uTime/);
});

test('上一版 旗艦體驗包含敘事、現代 CSS 與 fine-pointer 回饋', () => {
  assert.match(classic, /class="story-thesis"/);
  assert.match(classic, /class="scroll-hint" href="#story-thesis"/);
  assert.match(classic, /class="code-signal reveal"/);
  assert.match(classic, /class="code-proofs reveal"/);
  assert.match(classic, /class="chain-proof"/);
  assert.match(css, /@property --story-scroll/);
  assert.match(css, /animation-timeline: view\(\)/);
  assert.match(css, /container-type: inline-size/);
  assert.match(css, /:has\(:focus-visible\)/);
  assert.match(js, /matchMedia\('\(pointer: fine\)'\)/);
  assert.match(js, /setAttribute\('aria-current', 'location'\)/);
  assert.match(js, /classList\.add\('reveal-ready'\)/);
  assert.match(js, /classList\.add\('blurup-ready'\)/);
  assert.match(classic, /class="skip-link" href="#main-content"/);
});
