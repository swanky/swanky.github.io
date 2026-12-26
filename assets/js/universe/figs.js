/* 17 張說明圖的動畫：這裡只管什麼時候動、什麼時候停。
   - 原本的 SVG、數字、按鈕、圖說都留著，動畫是多鋪一層畫布加光，並安排出場順序。
   - 捲到眼前才動，離開畫面就停；按「暫停動畫」全部停住；讀者一碰按鈕或拉桿，那張圖就交給讀者操作。
   - 減少動態、沒有 JavaScript、網址帶 ?still 時不啟用，看到的是完整的靜態圖。某一張出錯就單獨退回靜態圖。 */
import { Fig } from './figs-kit.js';
import * as play from './figs-play.js';
import * as data from './figs-data.js';

const LIST = [
  ['[data-uc="coil"]', play.coil], ['[data-uc="lens"]', play.lens], ['[data-uc="weight"]', play.weight], ['[data-uc="wheel"]', play.wheel], ['[data-uc="slice"]', play.slice], ['[data-uc="flight"]', play.flight],
  ['.uc-rotation', data.orbit], ['[data-plot="tilt"]', data.tilt], ['[data-plot="paired"]', data.paired], ['[data-plot="budget"]', data.budget], ['.uc-design', data.design], ['.uc-bits', data.bits], ['[data-plot="spread"]', data.spread], ['.uc-twins', data.twins], ['[data-plot="cohort"]', data.cohort], ['[data-plot="chance"]', data.chance], ['[data-plot="clocks"]', data.clocks],
];
const args = new URLSearchParams(location.search), reduced = matchMedia('(prefers-reduced-motion: reduce)');
const figs = new Map(), live = new Set(); let raf = 0, last = 0, paused = false;

function drop(f, why) { live.delete(f); figs.delete(f.el); io.unobserve(f.el); f.quit(); if (why) console.warn('這張圖改用靜態版：', f.el.id || f.el.dataset.uc || f.el.className, why); }
function step(f, dt) { try { if (paused) f.settle(); else f.step(dt); } catch (e) { drop(f, e); } }
function tick(now) {
  raf = 0; if (paused || document.hidden || !live.size) return; const ms = now - last; if (ms >= 11) { last = now; const dt = Math.min(ms / 1000, .05); for (const f of live) step(f, dt); }
  raf = requestAnimationFrame(tick);
}
const wake = () => { if (!raf && !paused) { last = performance.now(); raf = requestAnimationFrame(tick); } };
const io = new IntersectionObserver((es) => { for (const e of es) { const f = figs.get(e.target); if (!f) continue; if (e.isIntersecting) { live.add(f); if (f.cur) f.fit(); step(f, 0); } else live.delete(f); } wake(); }, { rootMargin: '15% 0px' });
const ro = new ResizeObserver((es) => { for (const e of es) { const f = figs.get(e.target); if (f?.cur) try { f.mount(); if (paused) f.settle(); } catch (x) { drop(f, x); } } });

if (!args.has('still') && (args.has('motion') || !reduced.matches)) {
  for (const [sel, make] of LIST) {
    const el = document.querySelector(sel); if (!el) continue; const f = new Fig(el, make); figs.set(el, f); if (f.play) el.dataset.auto = '1';
    // 讀者自己按、自己拉，就不再自動播
    const mine = (e) => { if (e.isTrusted && e.target.closest('.uc-actions')) { if (el.dataset.uc !== 'wheel' || e.target === f.play) delete el.dataset.auto; } if (paused) step(f, 0); };
    el.addEventListener('click', mine); el.addEventListener('input', mine); io.observe(el); ro.observe(el);
  }
  addEventListener('uv-pause', (e) => { paused = e.detail; for (const f of figs.values()) if (paused) { f.was = f.play?.textContent === '暫停'; if (f.was) f.play.click(); } else if (f.was) { f.was = false; f.play.click(); } wake(); });
  document.addEventListener('visibilitychange', wake);
  reduced.addEventListener('change', () => { if (reduced.matches && !args.has('motion')) for (const f of [...figs.values()]) drop(f); });
  if (args.has('lab')) window.uf = { figs, live };
}
