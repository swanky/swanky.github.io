// verify-page.mjs — 用真的瀏覽器打開本機建置好的頁面，桌機與 390px 手機各跑一次，收集證據。
// 用法：
//   node verify-page.mjs --base http://127.0.0.1:8841 --out <證據目錄> [--tablet] /path/ [/path2/ ...]
//   --tablet：多跑一次 820px 平板
// 輸出：每頁每個 viewport 一張整頁截圖（<out>/<slug>-<寬>.png）＋ <out>/report.json；stdout 印摘要。
// exit code：0＝全部通過；1＝有頁面失敗（非 200、pageerror、橫向溢出、破圖、缺 H1、文字被擠窄或切掉、標題的標點掉到行首）；2＝參數或環境錯誤。
// 瀏覽器：預設用本機 Google Chrome；PLAYWRIGHT_MODULE、CHROME_PATH 環境變數可覆寫。
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
const opt = { base: '', out: '', paths: [] };
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--base') opt.base = args[++i];
  else if (args[i] === '--out') opt.out = args[++i];
  else if (args[i] === '--tablet') opt.tablet = true;
  else opt.paths.push(args[i]);
}
// Git Bash（MSYS）會把開頭是 / 的參數改寫成 Windows 路徑，例如 /technical/ → C:/Program Files/Git/technical/；在這裡還原
opt.paths = opt.paths.map((p) => {
  const m = p.replaceAll('\\', '/').match(/^[A-Za-z]:\/Program Files\/Git(\/.*)?$/);
  return m ? (m[1] || '/') : (p.startsWith('/') ? p : '/' + p);
});
if (!opt.base || !opt.out || opt.paths.length === 0) {
  console.error('用法：node verify-page.mjs --base <http://127.0.0.1:port> --out <dir> <path...>');
  process.exit(2);
}

const PW_CANDIDATES = [
  process.env.PLAYWRIGHT_MODULE,
  'C:/Users/swank/AppData/Roaming/npm/node_modules/@playwright/mcp/node_modules/playwright',
  'playwright',
].filter(Boolean);
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);

const require = createRequire(import.meta.url);
let chromium;
for (const m of PW_CANDIDATES) {
  try { ({ chromium } = require(m)); break; } catch { /* 試下一個 */ }
}
const executablePath = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chromium || !executablePath) {
  console.error(`找不到 playwright（試過 ${PW_CANDIDATES.join('、')}）或瀏覽器（試過 ${CHROME_CANDIDATES.join('、')}）`);
  process.exit(2);
}

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900 },
  ...(opt.tablet ? [{ name: 'tablet', width: 820, height: 1180 }] : []),
  { name: 'mobile', width: 390, height: 844, isMobile: true, deviceScaleFactor: 3 },
];
// 關掉 AOS 進場動畫：動畫中途量測與截圖會誤判位移與空白（memory reference_local_verify_toolbox）
const NO_ANIM_CSS = '[data-aos]{transition:none!important;transform:none!important;opacity:1!important;animation:none!important}';

mkdirSync(opt.out, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath });
const results = [];
try {
  for (const path of opt.paths) {
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: !!vp.isMobile,
        deviceScaleFactor: vp.deviceScaleFactor || 1,
      });
      const page = await ctx.newPage();
      // 不送 GA 等統計請求，避免污染正式數據
      await page.route(/googletagmanager\.com|google-analytics\.com/, (r) => r.fulfill({ status: 204, body: '' }));
      const pageErrors = [];
      const consoleErrors = [];
      page.on('pageerror', (e) => pageErrors.push(String(e.message || e)));
      page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

      const url = new URL(path, opt.base).href;
      let resp;
      try {
        resp = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      } catch (e) {
        results.push({ url, viewport: vp.name, status: 0, problems: [`無法開啟：${e.message.split('\n')[0]}`] });
        await ctx.close();
        continue;
      }
      await page.addStyleTag({ content: NO_ANIM_CSS });
      const facts = await page.evaluate(async () => {
        const imgs = [...document.images];
        imgs.forEach((img) => { img.loading = 'eager'; });
        await Promise.race([
          Promise.all(imgs.map((img) => img.decode().catch(() => {}))),
          new Promise((r) => setTimeout(r, 15000)),
        ]);
        await document.fonts.ready;
        const broken = imgs
          .filter((img) => img.complete && img.naturalWidth === 0 && img.currentSrc)
          .map((img) => img.currentSrc);
        return {
          title: document.title,
          h1: document.querySelectorAll('h1').length,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          images: imgs.length,
          broken,
          // 表格欄被擠成一兩個字寬（2026-12-08：nowrap 的首欄把「出處」欄擠成直排，溢出檢查抓不到）
          squeezedCells: [...document.querySelectorAll('td, th')]
            .filter((c) => c.offsetParent && c.textContent.trim().length > 6
              && c.clientWidth < parseFloat(getComputedStyle(c).fontSize) * 3.5)
            .map((c) => `${c.clientWidth}px「${c.textContent.trim().slice(0, 12)}」`),
          // 一段話被擠成一直條（2026-12-25：給某一段用的兩欄排法套到別頁的常見問題，問句變成兩個字一行；頁寬沒溢出，只有這項抓得到）
          thinText: [...document.querySelectorAll('main *')]
            .filter((e) => !e.closest('svg, [aria-hidden=true], td, th') && e.checkVisibility() && getComputedStyle(e).writingMode === 'horizontal-tb')
            .flatMap((e) => [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim().length > 7).map((n) => {
              // 量字實際佔的寬度和行數，不量外框：框可以很寬，字卻只排在其中一小欄
              const r = document.createRange(); r.selectNodeContents(n);
              const q = [...r.getClientRects()].filter((c) => c.width > 1), w = q.length ? Math.max(...q.map((c) => c.right)) - Math.min(...q.map((c) => c.left)) : 0;
              return { w, lines: new Set(q.map((c) => Math.round(c.top / 6))).size, f: parseFloat(getComputedStyle(e).fontSize), t: n.data.trim() };
            }))
            .filter((x) => x.lines >= 4 && x.w < x.f * 5)
            .map((x) => `${Math.round(x.w)}px 排了 ${x.lines} 行「${x.t.slice(0, 12)}」`),
          // 字被外框切掉（2026-12-25：標題設成不在詞中間換行，撐出 overflow: hidden 的連結框，手機少看到最後一個字；頁寬沒溢出，只有這項抓得到）
          cutText: [...document.querySelectorAll('main *')]
            .filter((e) => !e.closest('svg, [aria-hidden=true]') && e.checkVisibility())
            .flatMap((e) => [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim().length > 1).flatMap((n) => {
              const r = document.createRange(); r.selectNodeContents(n);
              const q = [...r.getClientRects()].filter((c) => c.width > 1); if (!q.length) return [];
              const left = Math.min(...q.map((c) => c.left)), right = Math.max(...q.map((c) => c.right));
              for (let p = e; p && p !== document.body; p = p.parentElement) {
                const s = getComputedStyle(p), b = p.getBoundingClientRect();
                if (/auto|scroll/.test(s.overflowX)) return []; // 本來就能左右滑
                if (!/hidden|clip/.test(s.overflowX)) continue;
                if (b.width < 2 || b.height < 2 || s.textOverflow === 'ellipsis') return []; // 只給螢幕閱讀器的字、刻意的省略號
                if (p.scrollWidth > p.clientWidth * 1.5) return []; // 整排本來就比框寬很多：會移動的一排泡泡、跟著鏡頭走的長圖
                if (left < b.right && right > b.right + 3) return [`右邊少 ${Math.round(right - b.right)}px「${n.data.trim().slice(0, 16)}」`];
              }
              return [];
            })),
          // 標題斷得難看（2026-12-25：手機上逗號、問號掉到行首，或最後一行只剩一個字；前面幾項都抓不到，一眼就看得出來）
          ...(() => {
            const bad = [], lone = [];
            document.querySelectorAll('main :is(h1, h2, h3, summary)').forEach((e) => {
              if (e.closest('[aria-hidden=true]') || !e.checkVisibility() || parseFloat(getComputedStyle(e).fontSize) < 10) return;
              const lines = [], walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
              while (walk.nextNode()) {
                const n = walk.currentNode; if (n.parentElement.closest('svg, small, .visually-hidden, .sr-only')) continue;
                for (let i = 0; i < n.data.length; i++) {
                  if (/\s/.test(n.data[i])) continue;
                  const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
                  const c = r.getBoundingClientRect(); if (!c.width) continue;
                  const mid = (c.top + c.bottom) / 2, last = lines[lines.length - 1];
                  if (last && Math.abs(last.mid - mid) < c.height * 0.55) last.t += n.data[i]; else lines.push({ mid, t: n.data[i] });
                }
              }
              const show = lines.slice(-2).map((l) => l.t.slice(-14)).join(' / ');
              if (lines.slice(1).some((l) => /^[，。、；：！？）」』》】]/.test(l.t))) bad.push(`「${lines.map((l) => l.t).join(' / ').slice(0, 40)}」`);
              else if (lines.length > 1 && /^[\u4e00-\u9fff][，。！？」）]*$/.test(lines[lines.length - 1].t)) lone.push(`「${show}」`);
            });
            return { badBreaks: bad, loneChars: lone };
          })(),
        };
      });
      const slug = path.replace(/^\/|\/$/g, '').replace(/[^\w.-]+/g, '_') || 'home';
      const shot = join(opt.out, `${slug}-${vp.width}.png`);
      await page.screenshot({ path: shot, fullPage: true });

      const status = resp ? resp.status() : 0;
      const problems = [];
      if (status !== 200) problems.push(`HTTP ${status}`);
      if (pageErrors.length) problems.push(`${pageErrors.length} 個 pageerror`);
      if (facts.scrollWidth > facts.innerWidth) problems.push(`橫向溢出 ${facts.scrollWidth}>${facts.innerWidth}`);
      if (facts.broken.length) problems.push(`${facts.broken.length} 張破圖`);
      if (facts.h1 !== 1) problems.push(`H1 有 ${facts.h1} 個`);
      if (facts.squeezedCells.length) problems.push(`${facts.squeezedCells.length} 個表格欄位被擠窄：${facts.squeezedCells.slice(0, 3).join('、')}`);
      if (facts.thinText.length) problems.push(`${facts.thinText.length} 段文字被擠成直條：${facts.thinText.slice(0, 3).join('、')}`);
      if (facts.cutText.length) problems.push(`${facts.cutText.length} 段文字被外框切掉：${facts.cutText.slice(0, 3).join('、')}`);
      if (facts.badBreaks.length) problems.push(`${facts.badBreaks.length} 個標題的標點掉到行首：${facts.badBreaks.slice(0, 3).join('、')}`);
      results.push({ url, viewport: vp.name, status, ...facts, pageErrors, consoleErrors, screenshot: shot, problems });
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}

writeFileSync(join(opt.out, 'report.json'), JSON.stringify(results, null, 2));
for (const r of results) {
  const mark = r.problems.length ? 'FAIL' : 'PASS';
  console.log(`${mark} ${r.viewport.padEnd(7)} ${r.url}  imgs=${r.images ?? '-'} console.error=${r.consoleErrors?.length ?? '-'}${r.problems.length ? '  ← ' + r.problems.join('；') : ''}`);
  if (r.loneChars?.length) console.log(`     提醒：${r.loneChars.length} 個標題最後一行只剩一個字：${r.loneChars.slice(0, 3).join('、')}`);
}
console.log(`report: ${join(opt.out, 'report.json')}`);
process.exit(results.some((r) => r.problems.length) ? 1 : 0);
