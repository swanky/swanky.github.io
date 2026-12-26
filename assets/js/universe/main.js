/* 〈從金木水火土到電，AI 能帶我們走向星際嗎？〉的動畫總管。

   頁面怎麼運作
   - 文章裡的 <section class="uv-act" data-act="幕名"> 是滿版的一幕：捲動推進，畫面由後方一張固定的 WebGL2 畫布畫出來。
   - 讀文字的時候，最近的那一幕留在後面，變暗、變糊；開信、大字這類標了 data-glow 的段落，後面會亮一點。
   - 每一幕都有靜態圖（.uv-still）。裝置設定減少動態效果、沒有 WebGL2、顯示卡中斷、程式出錯，看到的就是它，文字一字不少。
   檢查用的網址參數：?still 強制靜態，?motion 強制動態。 */
import { createStage } from './stage.js';
import { OPEN_LENGTH, BEAT } from './open.js';
import { clamp, smooth } from './gl.js';

const html = document.documentElement, root = document.querySelector('.post-content'), args = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
const wantMotion = !args.has('still') && (args.has('motion') || !reduced.matches);

const acts = [...document.querySelectorAll('.uv-act')].map((el) => {
  const name = el.dataset.act, open = name === 'open';
  const span = (n) => {
    if (n.dataset.mat !== undefined) { const k = +n.dataset.mat, last = k === 6; return [BEAT.first + k * BEAT.each + BEAT.turn * .55, last ? OPEN_LENGTH + 1 : BEAT.first + (k + 1) * BEAT.each - BEAT.turn * .05].map((x) => x / OPEN_LENGTH); }
    return n.dataset.at.split(' ').map((x) => +x / (n.dataset.unit === 's' ? OPEN_LENGTH : 1));
  };
  return { el, name, open, stage: el.querySelector('.uv-stage'), lift: +(el.dataset.lift || 0), dim: +(el.dataset.dim || .34), quality: 0, top: 0, height: 1,
    lines: [...el.querySelectorAll('[data-at],[data-mat]')].map((n) => { const [a, b] = span(n); return { n, a, b, k: -1 }; }), live: [...el.querySelectorAll('[data-live]')] };
});

// 標題照語意斷行，不把「AI」留在前一行
const title = document.querySelector('.article-header h1'), words = title?.textContent.trim().match(/^(.+?，)(AI .+?)(走向.+)$/);
if (words) title.replaceChildren(...words.slice(1).map((w) => { const s = document.createElement('span'); s.className = 'uv-ph'; s.textContent = w.replace(/ /g, '\u00a0'); return s; }));

if (acts.length && root) start();

function start() {
  if (!wantMotion) { html.classList.remove('uv'); return; }
  html.classList.add('uv');
  const canvas = document.createElement('canvas'); canvas.className = 'uv-canvas'; canvas.setAttribute('aria-hidden', 'true'); document.body.append(canvas);
  const low = innerWidth < 820 || (navigator.deviceMemory || 8) <= 3 || (!fine.matches && Math.min(screen.width, screen.height) < 820);
  let S = null, raf = 0, vh = innerHeight, vw = innerWidth, sy = scrollY, t = 0, last = 0, drawn = 0, cur = null, since = 0, paused = false, dirty = true, click = null, lost = false, skip = 0, py = scrollY, rush = 0;
  const mouse = [0, 0], ptr = [0, 0]; let hover = false, touched = -9, lift = 0, liftTo = 0, glow = 0;
  const paper = document.querySelector('.uv-paper'), glows = [...document.querySelectorAll('[data-glow]')];

  const quit = (why) => { cancelAnimationFrame(raf); raf = 0; html.classList.remove('uv', 'uv-on', 'uv-first', 'uv-reading'); canvas.remove(); cue.remove(); bSkip.remove(); if (reduced.matches && !args.has('motion')) controls.remove();   /* 說明圖還會動，暫停鈕要留著 */ acts.forEach((a) => { a.el.classList.remove('is-live'); a.lines.forEach((l) => { l.n.style.cssText = ''; }); }); if (why) console.info('動畫改用靜態圖：', why); };

  // 第一屏的提示；一開始捲就跟著標題淡掉
  const cue = document.createElement('p'); cue.className = 'uv-cue'; cue.setAttribute('aria-hidden', 'true'); cue.innerHTML = '往下捲<span>，畫面會跟著走</span><i class="bi bi-chevron-down"></i>'; document.querySelector('.article-header')?.append(cue);

  /* ── 量尺寸：內容一長高（圖載入、展開段落）就重量一次 ── */
  const measure = () => { vh = canvas.clientHeight || innerHeight; vw = canvas.clientWidth || innerWidth; const y = scrollY; for (const a of acts) { const r = a.el.getBoundingClientRect(); a.top = r.top + y; a.height = r.height; } dirty = true; };
  new ResizeObserver(measure).observe(root);
  let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { measure(); S?.resize(vw, vh); }, 120); });
  document.fonts?.ready.then(measure); addEventListener('load', measure);

  /* ── 游標、點擊 ── */
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { hover = true; mouse[0] = e.clientX / vw * 2 - 1; mouse[1] = 1 - e.clientY / vh * 2; } }, { passive: true });
  document.addEventListener('pointerleave', () => { hover = false; });
  acts.forEach((a) => a.stage.addEventListener('click', (e) => { if (!e.target.closest('a,button')) { click = [e.clientX / vw * 2 - 1, 1 - e.clientY / vh * 2]; if (!fine.matches) { mouse[0] = click[0]; mouse[1] = click[1]; touched = t; } dirty = true; } }));   // 觸控：點哪裡，畫面就跟到哪裡，幾秒後放開
  document.querySelector('#lake-letter > details')?.addEventListener('toggle', (e) => { liftTo = e.target.open ? 1 : 0; });

  /* ── 右下角：暫停、跳過這一段 ── */
  const controls = document.createElement('div'); controls.className = 'uv-controls';
  const say = (b, icon, label) => { b.firstChild.className = `bi bi-${icon}`; b.lastChild.textContent = label; b.setAttribute('aria-label', label); };
  const mk = (icon, label) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i class="bi bi-${icon}" aria-hidden="true"></i><span></span>`; say(b, icon, label); controls.append(b); return b; };
  const bSkip = mk('chevron-double-down', '跳到內文'), bPause = mk('pause-fill', '暫停動畫'); bSkip.hidden = true; document.body.append(controls);
  bPause.addEventListener('click', () => { paused = !paused; say(bPause, paused ? 'play-fill' : 'pause-fill', paused ? '播放動畫' : '暫停動畫'); html.classList.toggle('uv-paused', paused); dispatchEvent(new CustomEvent('uv-pause', { detail: paused })); dirty = true; });
  bSkip.addEventListener('click', () => { const a = acts.find((x) => scrollY >= x.top - vh * .5 && scrollY < x.top + x.height - vh * .4); if (a) scrollTo({ top: a.top + a.height - 70, behavior: 'instant' }); });

  /* ── 載入：先這一幕，再下一幕、上一幕；離太遠的釋放 ── */
  let busy = false; const bad = new Set();
  async function feed() {
    if (busy || !S || lost || !cur || rush > .5) return; const i = acts.indexOf(cur), want = [acts[i], acts[i + 1], acts[i - 1]].filter(Boolean).map((a) => a.name);
    const keep = new Set(acts.slice(Math.max(0, i - 2), i + 3).map((a) => a.name)); for (const n of S.loaded()) if (!keep.has(n)) S.drop(n);
    const n = want.find((x) => !S.ready(x) && !bad.has(x)); if (!n) return;
    busy = true; try { await S.load(n); } catch (e) { if (!lost) { bad.add(n); console.warn('這一幕改用靜態圖：', n, e); } } busy = false; dirty = true; feed();
  }

  /* ── 每一幕自己找得到順的畫質：慢就降，順了再慢慢加回去 ── */
  let slow = 0, quick = 0;
  function pace(a, ms) {
    if (ms > 120) return; a.cap ??= 1;
    if (ms > 23) { slow++; quick = 0; } else { quick++; slow = Math.max(0, slow - .5); }
    if (slow > 14) { a.cap = Math.max(.35, a.quality * .97); a.quality = Math.max(.32, a.quality * .80); slow = 0; if (a.quality <= .33) a.half = true; }
    if (quick > 150 && a.quality < a.cap) { a.quality = Math.min(a.cap, a.quality * 1.08); quick = 0; }
  }

  function text(a, q) {
    for (const l of a.lines) {
      const w = .045 * (a.open ? .35 : 1), k = (l.a <= 0 ? 1 : smooth(l.a, l.a + w, q)) * (l.b >= 1 ? 1 : 1 - smooth(l.b - w, l.b, q)), r = Math.round(k * 200) / 200;
      if (r === l.k) continue; l.k = r; l.n.style.opacity = r; l.n.style.transform = r < 1 ? `translateY(${(q < (l.a + l.b) / 2 ? 1 : -1) * (1 - r) * 22}px)` : '';
    }
    if (a.name === 'home') { a.el.style.setProperty('--shade', (1 - smooth(.885, .93, q)).toFixed(2)); a.el.classList.toggle('uv-day', q > .935); }   // 天亮以後，最後一句換成墨色
    const f = S?.scenes[a.name].live; if (f) for (const n of a.live) { const s = f(q, n.dataset.live); if (n.textContent !== s) n.textContent = s; }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame); const ms = now - last; if (ms < 11) return;                      // 高更新率螢幕也只畫到每秒七十幾格
    last = now; const dt = Math.min(ms, 60) / 1000, y = scrollY;
    if (Math.abs(y - sy) > vh * 1.3) sy = y; else { const d = (y - sy) * (1 - Math.exp(-dt * 11)); sy = Math.abs(d) < .05 ? y : sy + d; }
    // 點目錄會一口氣掠過好幾幕：先暗下來，到了再亮，途中也不載入
    const fast = Math.abs(y - py) / vh / dt > 11, was = rush > .5; py = y; rush += ((fast ? 1 : 0) - rush) * (1 - Math.exp(-dt * (fast ? 16 : 5))); if (rush > .5 !== was) { html.classList.toggle('uv-rush', !was); if (was) feed(); } if (rush > .01) dirty = true;
    if (!paused) t += dt; const k = 1 - Math.exp(-dt * 4.5), idle = fine.matches ? !hover : t - touched > 7; for (let i = 0; i < 2; i++) ptr[i] += ((idle ? (i ? .16 * Math.cos(t * .21) : .22 * Math.sin(t * .17)) : mouse[i]) - ptr[i]) * (paused ? 0 : k);
    lift += (liftTo - lift) * (1 - Math.exp(-dt * .55));

    // 哪一幕在畫面上
    let best = null, area = 0, near = null, dist = 1e9;
    for (const a of acts) { const top = a.top - y, bot = top + a.height, vis = clamp(Math.min(bot, vh) - Math.max(top, 0), 0, vh) / vh, d = top > vh ? top - vh : bot < 0 ? -bot : 0; if (vis > area) { area = vis; best = a; } if (d < dist) { dist = d; near = a; } }
    const a = best || near, reading = !best; if (a !== cur) { cur?.el.classList.remove('is-live'); cur = a; since = now; slow = quick = 0; dirty = true; feed(); }
    if (reading !== html.classList.contains('uv-reading')) html.classList.toggle('uv-reading', reading);
    bSkip.hidden = !(best && area > .6 && y > best.top + 20 && y < best.top + best.height - vh * 1.05);
    const range = a.open ? OPEN_LENGTH * vh : Math.max(a.height - vh, 1), q = clamp((sy - a.top) / range); if (best) text(a, q);
    if (a.open) { const h = smooth(.06, .34, (sy - a.top) / vh); if (h !== a.h) { a.h = h; html.style.setProperty('--uv-head', (1 - h).toFixed(3)); html.classList.toggle('uv-past', h >= 1); } }
    if (!S || lost) return;
    if (paper && paper.getBoundingClientRect().top <= 0) return;                                          // 亮底的參考資料蓋滿了，不用畫
    if (!S.ready(a.name)) { if (dirty) S.clear(); a.el.classList.remove('is-live'); dirty = false; feed(); return; }

    // 讀文字時後面放慢；手機讀文字時畫一張就停
    let g = 0; if (reading) for (const n of glows) { const r = n.getBoundingClientRect(); g = Math.max(g, smooth(vh * 1.05, vh * .62, r.top) * smooth(-vh * .05, vh * .35, r.bottom) * (+n.dataset.glow || 1)); }
    glow += (g - glow) * (1 - Math.exp(-dt * 3)); const lit = glow > .02;
    if (!dirty && ((paused && Math.abs(y - sy) < .5 && y === a.seen) || (reading && !lit && (low ? now - since > 700 : now - drawn < 46)) || (a.half && !reading && (skip ^= 1)))) { if (low && reading) return; if (!(a.half && !reading)) return; if (skip) return; }
    a.quality ||= S.slow ? S.scenes[a.name].ease ?? .72 : 1; if (!reading && !paused && drawn && now - since > 900) pace(a, ms);
    const r = a.stage.getBoundingClientRect(), win = reading ? [2, 3] : [r.bottom >= vh - 1 ? -.4 : 1 - r.bottom / vh, r.top <= 1 ? 1.4 : 1 - r.top / vh];
    S.quality = a.quality;
    try {
      S.render(a.name, { q, s: a.open ? clamp((sy - a.top) / vh, 0, OPEN_LENGTH) : 0, t, dt: paused ? 0 : dt, ptr: [ptr[0], ptr[1]], win, read: reading && !lit, dim: a.dim + (.95 - a.dim) * glow, col: [.5, .5 * Math.min(1, 760 / vw)], fade: smooth(0, 1, (now - since) / 520) * (1 - rush), lift: Math.max(a.lift * smooth(.12, 1, q), a.name === 'lake' && !a.lift ? lift : 0), click, quality: a.quality });
    } catch (e) { bad.add(a.name); S.drop(a.name); console.warn('這一幕改用靜態圖：', a.name, e); return; }
    click = null; drawn = now; a.seen = y; dirty = false; if (!reading) { a.el.classList.add('is-live'); if (a.open) html.classList.add('uv-first'); }
  }

  async function boot() {
    try { S = await createStage(canvas, { base: html.dataset.uvBase || '', low, dpr: Math.min(devicePixelRatio || 1, low ? 1.7 : 2), budget: low ? 1.15e6 : 2.1e6, force: args.has('motion') }); } catch (e) { return quit(e); }
    if (!S) return quit('這台裝置沒有 WebGL2');
    S.resize(vw, vh); S.env.fail = (e) => { console.warn('開場的一部分沒有載入：', e); }; html.classList.add('uv-on'); dirty = true; feed(); if (args.has('lab')) window.uv = { S, acts, set time(x) { t = x; }, get cur() { return cur; }, get t() { return t; } };
  }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; S = null; acts.forEach((a) => a.el.classList.remove('is-live')); html.classList.remove('uv-on', 'uv-first'); });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; bad.clear(); boot(); });
  reduced.addEventListener('change', () => { if (reduced.matches && !args.has('motion')) quit('裝置改成減少動態效果'); });
  measure(); text(acts[0], 0); raf = requestAnimationFrame(frame); boot();
}
