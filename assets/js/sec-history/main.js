/*
 * main.js：資安攻防史專欄的入口
 * 版本號跟著網址走，子模組才不會新舊混用；動畫圖等讀者快捲到了才載入。
 */
const v = new URL(import.meta.url).search;
const FILES = {
  helix: 'map', semaphore: 'one', enigma: 'one', cohen: 'two', trust: 'two', morris: 'three', mutation: 'three', slammer: 'four', memory: 'four',
  stuxnet: 'five', castle: 'five', atlas: 'atlas', clues: 'six', autoimmune: 'six', agent: 'seven', tte: 'seven', rain: 'rain', wound: 'eight', gates: 'eight',
  names: 'hats', house: 'house'
};

/* Safari 遇到「不斷字」的標題只在空格換行，所以在標點後面放看不見的斷點（內文標題在組稿時就放好了）。「192 年資安攻防史」要留在同一行 */
const h1 = document.querySelector('.article-header h1');
if (h1) h1.textContent = h1.textContent.trim().replace(/([，：；？！、]|攻防史)(?=.)/g, '$1\u200b').replace(/(\d) (?=年)/, '$1\u00a0');

const loaded = {};
const load = (f, K) => (loaded[f] = loaded[f] || import(`./scene-${f}.js${v}`).then((m) => m.default(K)));

import(`./kit.js${v}`).then((K) => {
  const figs = [...document.querySelectorAll('figure.sh[data-scene]')];
  const go = (fig) => load(FILES[fig.dataset.scene], K).then(() => K.mount(fig)).catch((e) => console.error('動畫圖載入失敗', fig.dataset.scene, e));
  if (!('IntersectionObserver' in window)) { figs.forEach(go); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); go(e.target); } }), { rootMargin: '1400px 0px' });
  figs.forEach((f) => io.observe(f));
  window.addEventListener('beforeprint', () => figs.forEach(go));
});
/* 讓漏洞自己走完全程的兩張圖：都是網頁文字，不用畫布 */
if (document.querySelector('.sh-pl, .sh-desk')) import(`./pipeline.js${v}`).then((m) => m.default()).catch((e) => console.error('路線圖載入失敗', e));
import(`./immune.js${v}`).catch((e) => console.error('守衛沒有上班', e));

/* 手機往回捲、再看一次圖的時候，全站的「回到頂端」會浮在「下一步」上，手一偏就被丟回最上面。底下是圖或可以按的區塊，就先收起來 */
const up = document.querySelector('.back-to-top');
if (up && 'IntersectionObserver' in window) {
  const under = new Set(), io = new IntersectionObserver((es) => { es.forEach((e) => under[e.isIntersecting ? 'add' : 'delete'](e.target)); up.classList.toggle('sh-hush', under.size > 0); }, { rootMargin: '-84% 0px 0px 0px' });
  document.querySelectorAll('figure.sh, .sh-hats, .sh-demo, .sh-lab, .sh-card, .sh-groups, .sh-tl').forEach((n) => io.observe(n));
}

/* 直接打開某一章的連結：字型換上來、圖做好以後，上面的版面會變高，停好了再對準一次。讀者自己動過就不管 */
if (location.hash.length > 1) {
  const n = document.getElementById(decodeURIComponent(location.hash.slice(1))), stop = new AbortController(); let was = NaN;
  if (n) {
    for (const t of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(t, () => stop.abort(), { passive: true, signal: stop.signal });
    const aim = () => { const at = Math.round(n.getBoundingClientRect().top + scrollY); if (!stop.signal.aborted && at !== was) { was = at; n.scrollIntoView({ block: 'start', behavior: 'instant' }); } };
    Promise.all([document.readyState === 'complete' || new Promise((r) => addEventListener('load', r, { once: true })), document.fonts && document.fonts.ready]).then(() => { aim(); for (const ms of [400, 1200, 2500]) setTimeout(aim, ms); setTimeout(() => stop.abort(), 2600); });
  }
}

/* 駭客名冊：一次看一種人；沒有 JS 就四種全部攤開 */
const gr = document.querySelector('.sh-groups');
if (gr) { const bs = [...gr.querySelectorAll('.sh-grp-pick .sh-chip')], show = (k) => { const pick = k === 'pick'; gr.classList.toggle('is-pick', pick); gr.querySelectorAll('.sh-grp').forEach((g) => { g.hidden = pick ? !g.querySelector('[data-pick]') : g.dataset.g !== k; }); bs.forEach((b) => { const on = b.dataset.go === k; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); }; bs.forEach((b) => b.addEventListener('click', () => show(b.dataset.go))); show(bs[0].dataset.go);
  /* 一類超過五張就先露四張，其他按一下才出來 */
  gr.querySelectorAll('.sh-grp > ul').forEach((u) => { const rest = [...u.children].slice(4); if (rest.length < 2) return; rest.forEach((n) => { n.hidden = true; }); const b = document.createElement('button'); b.type = 'button'; b.className = 'sh-chip sh-grp-more'; b.textContent = `再看 ${rest.length} 個`; b.addEventListener('click', () => { rest.forEach((n) => { n.hidden = false; }); rest[0].tabIndex = -1; rest[0].focus({ preventScroll: true }); b.remove(); }); u.after(b); }); }

/* 名詞表：先比對詞，找不到才比對說明 */
const gl = document.querySelector('.sh-gl');
if (gl) {
  const q = gl.querySelector('input'), n = gl.querySelector('.sh-gl-n'), none = gl.querySelector('.sh-gl-none'), ds = [...gl.querySelectorAll('details')];
  const rows = ds.map((d) => [...d.querySelectorAll('dl > div')].map((x) => [x, `${x.querySelector('dt').textContent} ${x.dataset.k || ''}`.toLowerCase(), x.textContent.toLowerCase()]));
  q.addEventListener('input', () => {
    const w = q.value.trim().toLowerCase(), by = rows.some((r) => r.some((x) => x[1].includes(w))) ? 1 : 2; let sum = 0;
    ds.forEach((d, i) => { let k = 0; rows[i].forEach((x) => { const on = !w || x[by].includes(w); x[0].hidden = !on; k += on; }); d.hidden = !k; d.open = w ? k > 0 : i === 0; sum += k; });
    n.textContent = w && sum ? `找到 ${sum} 個` : ''; none.hidden = sum > 0;
  });
}

/* 年表：只看一種顏色時，把每個年代都攤開 */
const tl = document.querySelector('.sh-tl');
if (tl) { const bs = [...tl.querySelectorAll('.sh-tl-b')]; bs.forEach((b) => { b.setAttribute('aria-pressed', b.classList.contains('is-on')); b.addEventListener('click', () => { tl.dataset.only = b.dataset.only; bs.forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); tl.querySelectorAll('details').forEach((d) => { d.open = !!b.dataset.only || d === tl.querySelector('details'); }); }); }); }
