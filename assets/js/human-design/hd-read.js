// hd-read.js — 人類圖首頁「三步讀圖」旁邊那張圖：用表單現在填的生日畫，
// 讀到哪一段、點到哪個名詞，就把圖上對應的地方亮出來，並說明這張圖的結果是怎麼看出來的。
// 圖由 hd-bodygraph 輸出（不改），這裡只在上面疊一層：蓋淡其他部分、描邊、標名稱。
import { toHumanDesignChart } from './hd-adapter.js';
import { renderBodygraph } from './hd-bodygraph.js';
import { CENTER_SHAPES2, CHANNEL_PATHS2, GATE_ANCHORS2, centerPathD2 } from './hd-geometry-v2.js';
import { TYPES, AUTHORITIES, DEFINITIONS, PROFILES } from './hd-data-texts.js';
import { CENTERS, CENTER_IDS } from './hd-data-centers.js';

const MOTORS = CENTER_IDS.filter((id) => CENTERS[id].motor);
// 名稱標在中心旁邊的哪裡：[x, y, 對齊]
const NAME_AT = {
  head: [626, 176, 'start'], ajna: [618, 350, 'start'], throat: [594, 556, 'start'], g: [404, 776, 'end'], heart: [712, 852, 'start'],
  sacral: [412, 934, 'end'], root: [594, 1242, 'start'], spleen: [190, 1146, 'middle'], solar: [810, 1146, 'middle'],
};
const AUTHORITY_AT = { emotional: ['solar'], sacral: ['sacral'], splenic: ['spleen'], ego: ['heart'], selfProjected: ['g', 'throat'], lunar: CENTER_IDS };

// 從喉嚨出發，沿接通的通道找最近的動力中心；沒有就回傳 null
function motorPath(chart) {
  const queue = [['throat', []]]; const seen = new Set(['throat']);
  if (!chart.definedCenters.includes('throat')) return null;
  while (queue.length) {
    const [at, via] = queue.shift();
    if (MOTORS.includes(at)) return via;
    for (const ch of chart.definedChannels) {
      if (!ch.centers.includes(at)) continue;
      const next = ch.centers.find((c) => c !== at);
      if (!seen.has(next)) { seen.add(next); queue.push([next, [...via, ch]]); }
    }
  }
  return null;
}

// 有顏色的中心連成幾組
function groups(chart) {
  const left = new Set(chart.definedCenters); const out = [];
  while (left.size) {
    const g = [left.values().next().value]; left.delete(g[0]);
    for (let i = 0; i < g.length; i++) for (const ch of chart.definedChannels) if (ch.centers.includes(g[i])) for (const c of ch.centers) if (left.delete(c)) g.push(c);
    out.push(g);
  }
  return out;
}

// 名詞旁邊的答案：這張圖的這一項是什麼
export function answer(key, chart) {
  const type = TYPES[chart.type]; const n = chart.definedCenters.length;
  return {
    type: type.nameZh, strategy: type.strategy, notself: type.notSelf, signature: type.signature,
    authority: AUTHORITIES[chart.authority].nameZh, definition: DEFINITIONS[chart.definition].nameZh,
    centers: `有定義 ${n} 個，開放 ${9 - n} 個`, channels: `${chart.definedChannels.length} 條通道，${Object.keys(chart.gateActivations).length} 個閘門`,
    profile: PROFILES[chart.profile]?.nameZh || chart.profile, cross: chart.incarnationCross?.nameZh || '',
  }[key];
}

// 每個主題要亮哪裡、標什麼、怎麼從圖上看出來
export function topic(key, chart, when) {
  const type = TYPES[chart.type]; const has = (id) => chart.definedCenters.includes(id);
  const name = (ids) => ids.map((id) => ({ id, text: CENTERS[id].nameZh }));
  if (key === 'type' || key === 'strategy' || key === 'notself' || key === 'signature') {
    const via = motorPath(chart); const linked = !!via;
    const centers = chart.type === 'reflector' ? CENTER_IDS : [...new Set(['sacral', 'throat', ...(via || []).flatMap((c) => c.centers)])];
    const how = chart.type === 'reflector' ? '九個中心都是空白的'
      : `${has('sacral') ? '薦骨中心有顏色' : (linked ? '薦骨中心是空白的' : '有顏色的中心裡沒有薦骨')}，喉嚨${linked ? '連到了動力中心' : (has('sacral') ? '沒有連到動力中心' : '也沒有連到動力中心')}（意志力、薦骨、情緒、根）`;
    const line = {
      type: `${how}，所以是「${type.nameZh}」。`,
      strategy: `「${type.nameZh}」的策略是「${type.strategy}」。`,
      notself: `「${type.nameZh}」偏離設計時，反覆出現的是「${type.notSelf}」。`,
      signature: `「${type.nameZh}」走在對的路上時，會感覺到「${type.signature}」。`,
    }[key];
    return { centers, channels: via || [], names: name(centers), say: line };
  }
  if (key === 'authority') {
    const at = AUTHORITY_AT[chart.authority] || chart.definedCenters; const a = AUTHORITIES[chart.authority].nameZh;
    const why = {
      emotional: '情緒中心有顏色，重要的決定等情緒走完一輪再做',
      sacral: '情緒中心空白、薦骨中心有顏色，做決定看身體當下的反應',
      splenic: '情緒和薦骨都空白，直覺中心有顏色，做決定看當下一閃而過的直覺',
      ego: '情緒、薦骨、直覺都空白，意志力中心有顏色，做決定先問自己想不想要',
      selfProjected: '情緒、薦骨、直覺、意志力都空白，G 中心接到喉嚨，做決定時聽自己怎麼說',
      mental: '沒有可以當作權威的中心，做決定要靠對話與環境',
      lunar: '九個中心都空白，重大決定等滿一個月亮週期（約 28 天）',
    }[chart.authority];
    return { centers: at, channels: [], names: name(at), say: `${why}：這是「${a}」。` };
  }
  const n = chart.definedCenters.length;
  if (key === 'centers') return { centers: CENTER_IDS, channels: [], names: name(CENTER_IDS), say: `有顏色的就是有定義，這張圖有 ${n} 個；空白的就是開放，有 ${9 - n} 個。` };
  if (key === 'channels') {
    const lit = Object.keys(chart.gateActivations).map(Number);
    return { centers: [], channels: chart.definedChannels, gates: lit, names: [], say: chart.definedChannels.length ? `亮起 ${lit.length} 個閘門，兩端都亮的接成 ${chart.definedChannels.length} 條通道。` : `亮起 ${lit.length} 個閘門，沒有兩端都亮的通道。` };
  }
  if (key === 'definition') {
    const g = groups(chart); const d = DEFINITIONS[chart.definition].nameZh;
    return { centers: chart.definedCenters, channels: chart.definedChannels, names: [], groups: g, say: g.length ? `有顏色的中心連成 ${g.length} 組，所以是「${d}」。` : `九個中心都是空白的，所以是「${d}」。` };
  }
  if (key === 'profile') {
    const p = chart.personality.sun; const d = chart.design.sun;
    return { centers: [], channels: [], gates: [p.gate, d.gate], names: [], marks: [{ side: 'p', gate: p.gate, text: '出生時的太陽', n: `${p.gate}.${p.line}` }, { side: 'd', gate: d.gate, text: '出生前的太陽', n: `${d.gate}.${d.line}` }], say: `出生時的太陽，小數點後是 ${p.line}；出生前的是 ${d.line}，合起來就是 ${chart.profile}。` };
  }
  if (key === 'cross') {
    const c = chart.crossGates; const m = [['p', c.pSun, '太陽'], ['p', c.pEarth, '地球'], ['d', c.dSun, '太陽'], ['d', c.dEarth, '地球']];
    return { centers: [], channels: [], gates: m.map((x) => x[1]), names: [], marks: m.map(([side, gate, text]) => ({ side, gate, text, n: gate })), say: chart.incarnationCross ? `這四個閘門加上人生角色，合起來是「${chart.incarnationCross.nameZh}」。` : '由出生時與出生前的太陽、地球四個閘門組成。' };
  }
  if (key === 'defined') return { centers: chart.definedCenters, channels: chart.definedChannels, names: name(chart.definedCenters), say: n ? `這張圖穩定不變的部分：${n} 個中心、${chart.definedChannels.length} 條通道。` : '九個中心都是空白的，沒有固定的中心和通道。' };
  return { say: `這是 ${when}的人類圖。<a href="#hd-form">換成你的生日</a>，它會跟著變。` };
}

// 兩側的標籤：左邊放出生前（紅），右邊放出生時（黑），上下錯開不重疊；線停在閘門的圈外
function markSvg(marks, small) {
  const size = small ? 52 : 30; const gap = size * 2.1; const out = [];
  for (const side of ['d', 'p']) {
    const left = side === 'd'; const x = left ? 6 : 994;
    const list = marks.filter((m) => m.side === side).map((m) => {
      const [gx, gy] = GATE_ANCHORS2[m.gate]; const wide = [...m.text].length * size + 120;
      const hit = left ? gx - 40 < x + wide : gx + 40 > x - wide; // 標籤那一行會碰到閘門
      return { ...m, gx, gy, y: hit ? (gy > 890 && gy < 1110 ? 850 : gy - size * 2) : gy };
    }).sort((a, b) => a.y - b.y);
    for (let i = list.length - 2; i >= 0; i--) list[i].y = Math.min(list[i].y, list[i + 1].y - gap);
    for (const m of list) {
      const y0 = m.y + size * 0.55; const x1 = left ? x + 60 : x - 60; const len = Math.hypot(m.gx - x1, m.gy - y0) || 1;
      out.push(`<path class="lead lead--${side}" d="M${x} ${y0} H${x1} L${m.gx - ((m.gx - x1) / len) * 26} ${m.gy - ((m.gy - y0) / len) * 26}"/><circle class="edge" cx="${m.gx}" cy="${m.gy}" r="25"/>`
        + `<text class="tag tag--${side}" x="${x}" y="${m.y}" text-anchor="${left ? 'start' : 'end'}">${m.text} <tspan class="tag--n">${m.n}</tspan></text>`);
    }
  }
  return out.join('');
}

function overlay(t, small) {
  const veil = (more = '') => `<rect class="veil" x="50" y="84" width="900" height="1232"${more}/>`; // 只蓋住圖，不蓋到下面的說明
  if (!t.centers) return veil();
  const shape = (id) => centerPathD2(CENTER_SHAPES2[id]);
  const line = (ch) => CHANNEL_PATHS2[ch.id].d;
  const holes = t.centers.map((id) => `<path d="${shape(id)}" stroke="#000" stroke-width="10"/>`).join('')
    + t.channels.map((ch) => `<path d="${line(ch)}" fill="none" stroke="#000" stroke-width="26" stroke-linecap="round"/>`).join('')
    + (t.gates || []).map((g) => `<circle cx="${GATE_ANCHORS2[g][0]}" cy="${GATE_ANCHORS2[g][1]}" r="21"/>`).join('');
  const group = (id) => Math.max(0, (t.groups || []).findIndex((g) => g.includes(id))); // 個人定義：每一組描不同顏色
  const edges = t.centers.map((id) => `<path class="edge edge--${group(id)}" d="${shape(id)}"/>`).join('');
  const names = t.names.map(({ id, text }) => { const [x, y, a] = NAME_AT[id]; return `<text class="tag" x="${x}" y="${y}" text-anchor="${a}">${text}</text>`; }).join('');
  return `<defs><mask id="hm-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1400"><rect width="1000" height="1400" fill="#fff"/><g class="lay">${holes}</g></mask></defs>`
    + `${veil(' mask="url(#hm-hole)"')}<g class="lay">${edges}${markSvg(t.marks || [], small)}${names}</g>`;
}

function start() {
  const root = document.querySelector('[data-read]'); const box = root?.querySelector('[data-map]'); if (!box) return;
  const say = root.querySelector('[data-map-say]'); const small = window.matchMedia('(max-width: 991px)');
  const blocks = [...root.querySelectorAll('[data-lit]:not(button)')]; const rows = [...root.querySelectorAll('button[data-lit]')].map((b) => ({ b, key: b.dataset.lit, row: b.closest('div') }));
  let chart = null; let when = ''; let dirty = true; let near = false;
  let step = 'all'; let pin = null; let hover = null; // 亮哪裡：滑鼠指著的 → 點過的 → 目前讀到的段落

  const paint = () => {
    if (!chart || !near) { dirty = true; return; }
    if (dirty) {
      box.innerHTML = `${renderBodygraph(toHumanDesignChart(chart), { theme: 'modern', background: false, ariaLabel: `${when}的人類圖` })}<svg aria-hidden="true"></svg>`;
      for (const svg of box.children) { svg.setAttribute('viewBox', '50 84 900 1232'); svg.removeAttribute('width'); svg.removeAttribute('height'); } // 裁掉圖四周的留白，畫得大一點
      dirty = false;
    }
    const key = hover || pin || step; const t = topic(key, chart, when);
    box.lastElementChild.innerHTML = overlay(t, small.matches); void box.offsetWidth; root.classList.toggle('is-lit', !!t.centers);
    if (!say.contains(document.activeElement)) say.innerHTML = t.say;
    for (const r of rows) { r.b.setAttribute('aria-pressed', r.key === pin); r.row.classList.toggle('is-on', r.key === key); }
  };

  // 鍵盤焦點還在說明裡的連結上就先不重寫，不然連結會連同焦點一起不見；離開後再補寫
  say.addEventListener('focusout', () => setTimeout(paint));

  for (const r of rows) {
    r.b.addEventListener('click', () => { pin = pin === r.key ? null : r.key; paint(); });
    // 捲動時頁面從滑鼠底下滑過不算指著，真的移動滑鼠才算
    r.row.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && hover !== r.key) { hover = r.key; paint(); } });
    r.row.addEventListener('pointerleave', () => { if (hover === r.key) { hover = null; paint(); } });
  }

  // 目前讀到哪一段：手機的圖黏在上半部，判斷線要放低一點
  let ticking = false;
  const follow = () => {
    ticking = false; if (!near) return;
    const line = window.innerHeight * (small.matches ? 0.7 : 0.5); let now = blocks[0];
    for (const b of blocks) if (b.getBoundingClientRect().top <= line) now = b;
    if (now.dataset.lit !== step) { step = now.dataset.lit; pin = null; hover = null; paint(); }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(follow); } }, { passive: true });
  new IntersectionObserver((es) => { near = es[0].isIntersecting; if (near) { follow(); paint(); } }, { rootMargin: '300px' }).observe(root);
  small.addEventListener('change', paint);

  document.addEventListener('hd:sky', (e) => {
    chart = e.detail.chart; when = e.detail.when; dirty = true;
    root.querySelectorAll('[data-ans]').forEach((el) => { const a = answer(el.dataset.ans, chart); el.hidden = !a; el.innerHTML = `<span>這張圖：</span>${a}`; });
    paint();
  });

  // 報告內頁：捲到時像扇子一樣打開
  const fan = document.querySelector('[data-fan]');
  if (fan) { fan.classList.add('is-shut'); new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { fan.classList.remove('is-shut'); io.disconnect(); } }, { threshold: 0.6 }).observe(fan); }
}

// 測試時沒有網頁，只用上面的 topic()
if (typeof document !== 'undefined') start();
