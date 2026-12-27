// column.js — 技術專欄列表頁：城市（挑主題、看窗、點窗進文章）＋清單（卡片或列表、篩主題、找關鍵字、一次多看 18 篇）。
// 文章資料直接讀頁面上的清單 #ca-l（新的在前面），不另存一份；主題順序＝頁面上 .cl__t 的順序（依篇數由少到多），也就是樓由左到右。
// 看到哪裡（哪棟樓、篩哪個主題、找什麼字、列了幾篇）記在 history.state，讀完文章按上一頁會回到原樣。搜尋的字留在瀏覽器裡，不送去統計。
import { City } from './city.js?v=20261227-1';

const $ = (s, el = document) => el.querySelector(s); const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const box = $('#cl-map'); const hero = $('#city'); const tip = $('#cl-tip'); const tabs = $$('.cl__t button'); const panels = $$('[data-panel]'); const wide = matchMedia('(min-width: 1000px)'); const glide = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
const rows = $$('#ca-l > li'); const post = rows.map((li, i) => ({ li, id: rows.length - 1 - i, topic: li.dataset.t, url: $('a', li).href, title: $('h3', li).textContent, day: $('time', li).textContent, img: $('img', li).getAttribute('src'), text: `${$('h3', li).textContent} ${$('p', li).textContent} ${$('.ca__m span', li).textContent}`.toLowerCase() })); const byId = new Map(post.map((p) => [p.id, p]));
const topics = tabs.map((b) => b.dataset.topic); const say = (name, more) => window.gtag && window.gtag('event', name, { ...more, from_page: location.pathname });
const TONE = ['#7f9dff', '#ffb454', '#5b9bff', '#59c8ff', '#ffc93d', '#c79bff', '#5b9bff', '#ff8f7a', '#66d4ff'];

/* ---------- 城市 ---------- */
let city = null; let now = ''; const live = () => city && city.gl; // 畫布中途失效會換成靜態圖，圖上的樓對不到座標，就只留下方的主題按鈕
let room = null; // 每棟樓最高可以到幾像素：上面有字或圖的，只能長到它的下緣；看單一主題時沿用看整座城時量的
const frame = () => {
  const w = box.clientWidth; const h = box.clientHeight; const tab = wide.matches ? $('.cl__t').offsetHeight : 0; const pad = wide.matches ? $('.cl__t').offsetLeft / w : 16 / w; const base = wide.matches ? (h - tab - 6) / h : 0.9;
  if (!now || !room) {
    const o = box.getBoundingClientRect(); const lot = (w * (1 - pad * 2)) / topics.length; const over = wide.matches ? [$('h1', hero), ...$$('.cl__p[data-panel=""] > *'), $('.cl__new')].map((e) => e.getBoundingClientRect()).filter((r) => r.width) : [];
    room = topics.map((_, i) => { const mid = o.left + w * pad + lot * (i + 0.5); return (h * base - Math.max(12, ...over.filter((r) => r.left < mid + lot * 0.42 && r.right > mid - lot * 0.42).map((r) => r.bottom - o.top + 18))) * 0.955; });
  }
  return wide.matches ? { pad, base, room, fx: 0.72, fy: (h - tab) / h / 2 + 0.01, fh: (h - tab) / h - 0.05, fw: 0.25, yaw: -0.26 } : { pad, base, room, fx: 0.5, fy: 0.5, fh: 0.86, fw: 0.5, yaw: 0.3 };
};
try {
  city = new City(box, topics.map((t, i) => ({ tone: TONE[i % TONE.length], wins: post.filter((p) => p.topic === t).map((p) => p.id).sort((a, b) => a - b) })), frame);
  city.light(post.map((p) => p.id).reverse(), 2.2); covers(); document.fonts.ready.then(() => city.fit());
} catch (e) { box.classList.add('is-flat'); }

// 封面由新到舊慢慢載進窗裡；同時最多六張，不和首屏搶頻寬
function covers() {
  const line = post.filter((p) => topics.includes(p.topic)); const cv = document.createElement('canvas'); cv.width = 256; cv.height = 144; const c = cv.getContext('2d');
  const next = async () => {
    const p = line.shift(); if (!p) return; const im = new Image(); im.src = p.img;
    try { await im.decode(); if (im.naturalWidth === 256 && im.naturalHeight === 144) city.picture(p.id, im); else { const k = Math.max(256 / im.naturalWidth, 144 / im.naturalHeight); const w = im.naturalWidth * k; const h = im.naturalHeight * k; c.drawImage(im, (256 - w) / 2, (144 - h) / 2, w, h); city.picture(p.id, cv); } } catch (e) { /* 這扇窗維持素色的燈 */ }
    return next();
  };
  const go = () => { for (let i = 0; i < 6; i++) next(); }; if (document.readyState === 'complete') go(); else addEventListener('load', go);
}

function pick(topic, by) {
  if (topic === now) return; const from = now; now = topic; const i = topics.indexOf(topic); hero.classList.toggle('is-near', i >= 0); shut();
  tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)));
  panels.forEach((p) => { const on = p.dataset.panel === topic; p.hidden = !on; p.classList.toggle('is-in', on); });
  if (city) { city.fit(); city.focus(i); const first = i < 0 ? [] : $$(`#topic-${topic} .cl__f a`).map((a) => post.find((p) => p.url === a.href)?.id).filter((n) => n >= 0); city.hot(first); }
  if (!by) return; keep(topic ? `topic-${topic}` : ''); say('advisory_decide', { place: 'column_city', choice: topic || 'all' }); if (!wide.matches && hero.getBoundingClientRect().top < -40) hero.scrollIntoView({ behavior: glide });
  if (by === 'key') (topic ? $(`#topic-${topic} h2`) : tabs.find((b) => b.dataset.topic === from))?.focus({ preventScroll: true }); // 鍵盤：進去時停在主題名，回來時停在剛才那棟樓
}
$$('[data-topic]', hero).forEach((b) => b.addEventListener('click', (e) => pick(b.dataset.topic === now ? '' : b.dataset.topic, e.detail ? 'tap' : 'key')));

let over = -1;
function shut() { tip.hidden = true; tip.classList.remove('is-tap'); hero.classList.remove('is-over'); if (over >= 0 && city) mark(-1); over = -1; }
function mark(id) { if (!city) return; const w = city.of.get(id); const old = city.of.get(over); if (old) old.g[2] = old.keep ? 1 : 0; if (w) { w.keep = w.g[2] === 1; w.g[2] = 1; } city.run(true); }
function show(id, tap) {
  if (id === over && !tap) return; const p = byId.get(id); if (!p) return shut(); mark(id); over = id; hero.classList.add('is-over');
  tip.href = p.url; $('img', tip).src = p.img; const s = $('span', tip); s.textContent = p.title; const d = document.createElement('small'); d.textContent = p.day; s.prepend(d); tip.hidden = false; tip.classList.toggle('is-tap', !!tap);
  const r = city.rect(city.of.get(id)); const o = box.getBoundingClientRect(); const q = hero.getBoundingClientRect(); const dx = o.left - q.left; const dy = o.top - q.top; const x = Math.max(8, Math.min(q.width - 240, dx + (r.l + r.r) / 2 - 116)); let y = dy + r.t - tip.offsetHeight - 12; if (y < 6) y = Math.min(q.height - tip.offsetHeight - 6, dy + r.b + 12); tip.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px)`;
}
const spot = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const tower = (x) => { const w = box.clientWidth; const pad = frame().pad * w; return topics[Math.max(0, Math.min(topics.length - 1, Math.floor((x - pad) / ((w - pad * 2) / topics.length))))]; };
if (city) {
  box.addEventListener('webglgone', shut);
  box.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch' || !live()) return; const id = city.hit(...spot(e)); if (id < 0) shut(); else show(id); });
  box.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') shut(); });
  box.addEventListener('click', (e) => {
    if (!live()) return; const at = spot(e); const id = city.hit(...at); const touch = e.pointerType === 'touch' || !matchMedia('(hover: hover)').matches;
    if (!now && touch) return pick(tower(at[0]), 'tap'); if (id >= 0) { if (touch) return show(id, true); say('advisory_decide', { place: 'column_window', choice: new URL(byId.get(id).url).pathname }); if (e.ctrlKey || e.metaKey) window.open(byId.get(id).url, '_blank', 'noopener'); else location.href = byId.get(id).url; } else if (!now) pick(tower(at[0]), 'tap'); else shut();
  });
}

/* ---------- 清單 ---------- */
const all = $('#all'); const box2 = $('#ca-q'); const chips = $$('.ca__t button'); const note = $('#ca-n'); const more = $('#ca-more'); const clear = $('#ca-x'); const sum = $('#ca-s'); const every = $('#ca-all'); const STEP = 18; let kind = ''; let limit = STEP; let word = ''; let timer = 0; let count = 0;
function list() {
  const words = word.toLowerCase().split(/\s+/).filter(Boolean); const hits = post.filter((p) => (!kind || p.topic === kind) && words.every((w) => p.text.includes(w))); count = hits.length;
  post.forEach((p) => { p.li.hidden = true; }); hits.slice(0, limit).forEach((p) => { p.li.hidden = false; });
  more.hidden = every.hidden = count <= limit; sum.textContent = count > limit ? `已顯示 ${limit} 篇，共 ${count} 篇` : count > STEP ? `${count} 篇都列出來了` : ''; more.textContent = `再看 ${Math.min(STEP, count - limit)} 篇`; clear.hidden = !words.length;
  note.textContent = count === post.length ? '' : count ? `找到 ${count} 篇` : `${kind ? '這個主題裡' : ''}沒有找到。換一個短一點的詞試試。`;
  chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === kind)));
}
// 大圖卡片或一篇一列，記住上次選的
const looks = $$('.ca__v button'); const SIZES = { card: $('#ca-l img').sizes, row: '(max-width: 899px) 118px, 200px' };
function look(v) { $('#ca-l').classList.toggle('is-card', v === 'card'); looks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v))); rows.forEach((li) => { $('img', li).sizes = SIZES[v]; }); }
looks.forEach((b) => b.addEventListener('click', () => { look(b.dataset.v); try { localStorage.setItem('column_look', b.dataset.v); } catch (e) { /* 不能存就只管這一次 */ } say('advisory_decide', { place: 'column_look', choice: b.dataset.v }); }));
try { if (localStorage.getItem('column_look') === 'row') look('row'); } catch (e) { /* 讀不到就用卡片 */ }
const state = () => ({ city: now, kind, word, limit });
function keep(hash) { const u = new URL(location.href); if (kind) u.searchParams.set('topic', kind); else u.searchParams.delete('topic'); if (hash !== undefined) u.hash = hash; history.replaceState(state(), '', u); }
chips.forEach((b) => b.addEventListener('click', () => { kind = b.dataset.f; limit = STEP; list(); keep(); }));
box2.addEventListener('input', () => { word = box2.value; limit = STEP; list(); clearTimeout(timer); timer = setTimeout(() => { keep(); if (word.trim().length > 1) say('column_search', { topic: kind || 'all', results: count }); }, 1200); });
clear.addEventListener('click', () => { kind = word = box2.value = ''; limit = STEP; list(); keep(); box2.focus(); });
more.addEventListener('click', () => { const from = limit; limit += STEP; list(); keep(); const next = post.filter((p) => !p.li.hidden)[from]; if (next) $('a', next.li).focus({ preventScroll: true }); });
every.addEventListener('click', () => { limit = post.length; look('row'); list(); keep(); $('.ca__n').scrollIntoView({ behavior: 'instant' }); say('advisory_decide', { place: 'column_look', choice: 'all' }); });
$('#ca-l').addEventListener('click', () => keep());
// 「看這一區全部」：同一頁裡切換；另開分頁時，網址自己帶著主題
$$('[data-all]').forEach((a) => a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); kind = a.dataset.all; word = box2.value = ''; limit = STEP; list(); history.pushState(state(), '', a.href); all.scrollIntoView({ behavior: glide }); if (!e.detail) $('h2', all).focus({ preventScroll: true }); }));

const inHash = () => topics.find((t) => location.hash === `#topic-${t}`) || '';
function set(s) { kind = s.kind; word = box2.value = s.word; limit = s.limit; list(); pick(s.city); }
const ask = topics.find((t) => t === new URLSearchParams(location.search).get('topic')) || '';
set(history.state && history.state.limit ? history.state : { city: inHash() || (location.hash === '#all' ? '' : ask), kind: ask, word: '', limit: STEP }); keep();
addEventListener('popstate', (e) => { if (e.state && e.state.limit) set(e.state); else { if (inHash()) pick(inHash()); keep(); } });
