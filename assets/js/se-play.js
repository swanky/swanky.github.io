/* 軟體工程學習區「動手玩」：十題互動。
   容器是 <div class="sew" data-sew="代號">，每題都是先猜、看結果、再自己玩。樣式在 assets/css/se-play.css。
   calc 裡是純計算，tests/se-play.test.mjs 會對照各頁寫出來的數字；改公式前先跑測試。 */

/* ── 計算 ── */
const big10 = (k) => 10n ** BigInt(k);
export const calc = {
  /* 店員平均一分鐘一杯、快慢隨機、客人隨機到：平均先排 n/(60−n) 分鐘，平均有 ρ²/(1−ρ) 個人在排 */
  wait: (n) => n / (60 - n),
  line: (n) => (n / 60) ** 2 / (1 - n / 60),
  busy: (n) => n / 60,
  /* 每個人遲到的機會 q；pair＝每個位子找兩個人，兩個都遲到才算遲到 */
  onTime: (n, q, pair) => Math.exp(n * Math.log1p(-(pair ? q * q : q))),
  /* 事先講好測 n 次、全部通過，失敗率的 95% 上界；一律往上進位到兩位有效數字 */
  upper(n) {
    const q = -Math.expm1(Math.log(0.05) / n) * 100;
    const k = 10 ** (1 - Math.floor(Math.log10(q)));
    return Math.ceil(q * k - 1e-9) / k;
  },
  chance(scores, t) {
    const m = Math.max(...scores);
    const e = scores.map((x) => Math.exp((x - m) / t));
    const z = e.reduce((a, b) => a + b);
    return e.map((x) => x / z);
  },
  take: (own, msg) => Math.max(own, msg) + 1,
  major: (n) => Math.floor(n / 2) + 1,
  collatz(n) {
    const a = [n];
    while (n !== 1 && a.length < 2000) { n = n % 2 ? 3 * n + 1 : n / 2; a.push(n); }
    return a;
  },
  /* 電腦裡那個小數的完整十進位寫法 */
  exact(v) {
    if (v === 0) return '0';
    const sign = v < 0 ? '-' : '';
    v = Math.abs(v);
    let k = 0;
    while (!Number.isInteger(v) && k < 1100) { v *= 2; k++; }
    const t = (BigInt(v) * 5n ** BigInt(k)).toString().padStart(k + 1, '0');
    return sign + (k ? `${t.slice(0, -k)}.${t.slice(-k).replace(/0+$/, '')}`.replace(/\.$/, '') : t);
  },
  /* 十進位字串 → [整數, 小數位數]，拿來做「心裡算的」精確加法 */
  dec(t) {
    const m = /^([+-]?)(\d*)\.?(\d*)$/.exec(t.trim());
    const n = BigInt(m[2] + m[3] || 0);
    return [m[1] === '-' ? -n : n, m[3].length];
  },
  plus(s, t) {
    const [a, i] = calc.dec(s), [c, j] = calc.dec(t), k = Math.max(i, j);
    let n = a * big10(k - i) + c * big10(k - j);
    const g = n < 0n ? '-' : '';
    if (n < 0n) n = -n;
    const d = n.toString().padStart(k + 1, '0');
    return g + (k ? `${d.slice(0, -k)}.${d.slice(-k)}`.replace(/\.?0+$/, '') : d);
  },
  /* 十進位字串 t 離 base 有幾格（一格＝相鄰兩個存得下的數的距離 u） */
  steps(t, base, u) {
    const [a, i] = calc.dec(t), [b, j] = calc.dec(calc.exact(base)), [c, k] = calc.dec(calc.exact(u));
    const m = Math.max(i, j, k);
    const d = a * big10(m - i) - b * big10(m - j);
    return Number((d * 1000000n) / (c * big10(m - k))) / 1e6;
  },
  /* 某個正數旁邊，相鄰兩個存得下的數差多少 */
  ulp(v) {
    const e = Math.floor(Math.log2(Math.abs(v)));
    let u = 2 ** (e - 52);
    if (Math.abs(v) < 2 ** e) u /= 2;
    return u;
  },
};

/* ── 小工具 ── */
const SVG = /^(svg|g|path|circle|ellipse|rect|line|polyline|text)$/;
const el = (tag, attrs = {}, ...kids) => {
  const n = SVG.test(tag) ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v === null || v === undefined) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'text') n.textContent = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
  return n;
};
/* **粗體** 轉成 <b>，其餘一律當文字，不拼 HTML */
const rich = (t) => t.split('**').map((x, i) => (i % 2 ? el('b', { text: x }) : x));
const say = (node, t) => node.replaceChildren(...rich(t));
const num = (x) => x.toLocaleString('en-US');
const pct = (x) => (x === 0 ? '0%' : x === 1 ? '100%' : x < 1e-4 ? '不到 0.01%' : x >= 0.9995 ? '99.9% 以上' : `${(x * 100).toFixed(x < 0.1 ? 2 : 1)}%`);
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pause = (ms) => new Promise((r) => { setTimeout(r, calm() ? 0 : ms); });
const btn = (t, fn, cls = '') => el('button', { type: 'button', class: `sew-b ${cls}`.trim(), onclick: fn }, t);
const row = (...kids) => el('div', { class: 'sew-row' }, ...kids);
/* 桌機左圖右操作、手機上圖下操作：拉滑桿時圖一直看得到 */
const pair = (see, act) => el('div', { class: 'sew-pair' }, el('div', { class: 'sew-see' }, ...see), el('div', { class: 'sew-act' }, ...act));
const live = () => el('p', { class: 'sew-out', 'aria-live': 'polite' });

function guess(root, q, options, right, reveal) {
  const box = el('div', { class: 'sew-q' }, el('p', { class: 'sew-q__t', text: q }));
  const board = el('div', { class: 'sew-board' });
  board.hidden = true;
  box.append(row(...options.map((t, i) => btn(t, () => {
    const r = el('p', { class: 'sew-q__r', tabindex: '-1' }, ...rich(right === null ? `你猜「${t}」。結果在下面。` : i === right ? `你猜「${t}」，**猜對了**。` : `你猜「${t}」。答案是「**${options[right]}**」。`));
    box.replaceChildren(r);
    board.hidden = false;
    r.focus({ preventScroll: true });
    reveal(i);
  }))));
  root.append(box, board);
  return board;
}

function slider(label, min, max, step, value, fmt, onInput) {
  const out = el('output', { class: 'sew-sl__v' });
  const input = el('input', { type: 'range', min, max, step, value, 'aria-label': label });
  const paint = () => {
    const t = fmt(+input.value);
    out.textContent = t;
    input.setAttribute('aria-valuetext', t);
    input.style.setProperty('--p', `${((input.value - min) / (max - min)) * 100}%`);
  };
  input.addEventListener('input', () => { paint(); onInput(+input.value); });
  paint();
  return {
    node: el('div', { class: 'sew-sl' }, el('span', { class: 'sew-sl__t', text: label }), out, input),
    get value() { return +input.value; },
    set(v) { input.value = v; paint(); },
  };
}

function choice(labels, now, onPick, name) {
  const node = el('div', { class: 'sew-seg', role: 'group', 'aria-label': name });
  const set = (i) => [...node.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  labels.forEach((t, i) => node.append(btn(t, () => { set(i); onPick(i); })));
  set(now);
  return { node, set };
}

function toggle(label, onChange) {
  const input = el('input', { type: 'checkbox', onchange: () => onChange(input.checked) });
  return { node: el('label', { class: 'sew-ck' }, input, el('span', { text: label })), get on() { return input.checked; } };
}

/* 折線圖共用的底：橫線＋刻度字 */
const grid = (lines, x0, x1) => lines.flatMap(([y, t]) => [
  el('line', { x1: x0, x2: x1, y1: y, y2: y, class: 'sew-grid' }),
  el('text', { x: x0 - 8, y: y + 5, 'text-anchor': 'end', class: 'sew-tick', text: t }),
]);

/* ── 十題 ── */
const W = {
  /* 最後一個名額：每個人兩步，先看名額，看到還有才登記；登記時把名額寫成「剛才看到的減一」 */
  last(root) {
    const who = ['小安', '小貝'], options = ['只有一個人', '兩個都成功', '兩個都沒報上'];
    const orders = ['001', '110', '0101', '0110', '1001', '1010'];
    const tried = new Map();
    let left, list, seen, end, path, bound = false, auto = false;
    const n = el('b'), names = [el('li'), el('li')], out = live(), track = el('ol', { class: 'sew-track', 'aria-label': '依照順序發生的事' });
    const sheet = el('div', { class: 'sew-sheet' }, el('p', { class: 'sew-sheet__h', text: '報名表' }), el('p', { class: 'sew-sheet__n' }, '剩下 ', n, ' 個名額'), el('ol', {}, ...names));
    const cards = who.map((w, i) => {
      const bubble = el('p', { class: 'sew-say' }), b = btn('', () => step(i), 'is-main');
      return { bubble, b, node: el('div', { class: `sew-p is-${i}` }, el('b', { text: w }), bubble, b) };
    });
    const got = el('ul', { class: 'sew-got' }), gotBox = el('div', { class: 'sew-gotbox' }, el('p', { text: '順序一共有六種，試過的會亮起來' }), got);
    const lock = toggle('把「看」和「登記」綁成一步，中間不准插隊', (on) => { bound = on; gotBox.hidden = on; start(); });
    const again = btn('重新排一次', () => start());
    const play = el('div', { class: 'sew-free' }, row(again, lock.node), gotBox);
    const look = (i) => { seen[i] = left; if (!left) end[i] = 1; };
    const sign = (i) => { list.push(who[i]); left = seen[i] - 1; end[i] = 1; };
    const log = (i, t) => track.append(el('li', { class: `is-${i}` }, el('b', { text: who[i] }), t));
    function step(i) {
      if (end[i]) return;
      path += i;
      if (bound) {
        look(i);
        if (end[i]) log(i, '看完，額滿了'); else { sign(i); log(i, '看完就登記'); }
      } else if (seen[i] === null) { look(i); log(i, `看名額：剩 ${seen[i]}`); } else { sign(i); log(i, '登記，把名額寫成 0'); }
      if (end[0] && end[1] && !bound) tried.set(path, list.length > 1);
      draw();
    }
    function start() { left = 1; list = []; seen = [null, null]; end = [0, 0]; path = ''; track.replaceChildren(); draw(); }
    function draw() {
      n.textContent = left;
      names.forEach((li, i) => { li.textContent = list[i] || ''; li.className = list[i] ? `is-${who.indexOf(list[i])}` : ''; });
      sheet.classList.toggle('is-over', list.length > 1);
      cards.forEach((c, i) => {
        c.bubble.textContent = end[i] ? (list.includes(who[i]) ? '報名成功！' : '額滿，沒報上') : seen[i] === null ? '還沒看名額' : '看到還剩 1 個';
        c.b.textContent = bound ? '看完就登記' : seen[i] === null ? '看名額' : '登記';
        c.b.hidden = !!end[i] || auto;
      });
      got.replaceChildren(...orders.map((o) => el('li', { class: tried.has(o) ? (tried.get(o) ? 'is-bad' : 'is-ok') : '' },
        el('span', { 'aria-hidden': 'true' }, ...[...o].map((c) => el('i', { class: `is-${c}` }))), el('small', { text: tried.has(o) ? (tried.get(o) ? '多收一人' : '沒事') : '還沒試' }))));
      if (auto) return;
      const over = [...tried.values()].filter(Boolean).length;
      if (!(end[0] && end[1])) say(out, '下一步輪到誰？你來決定。');
      else {
        const res = list.length > 1 ? '名單上有 **2** 個人，名額明明只有 1 個。表上寫著「剩 0」，看起來一切正常。' : `只收到**${list[0]}**。${who[1 - who.indexOf(list[0])]}看名額的時候，已經是 0 了。`;
        say(out, res + (bound ? '不管誰先按，都只會收到一個人。' : tried.size === 6 ? `六種順序都試完了：**${over}** 種多收，**${6 - over}** 種沒事。只有一個人從頭做到尾，才不會出錯。` : ''));
      }
    }
    const board = guess(root, '最後會有幾個人報名成功？', options, 1, async () => {
      auto = true; play.hidden = true; start();
      say(out, '看仔細，順序是這樣：');
      for (const i of [0, 1, 0, 1]) { await pause(900); step(i); }
      auto = false; draw();
      say(out, '小安看名額，剩 1；小貝也看，還是剩 1。小安登記，把名額寫成 0；小貝也登記，又寫成 0。**名單上有兩個人，表上卻寫著「剩 0」**，看起來一切正常。');
      play.hidden = false;
      again.textContent = '換我排順序';
      again.addEventListener('click', () => { again.textContent = '重新排一次'; }, { once: true });
    });
    board.append(el('div', { class: 'sew-last' }, sheet, el('div', { class: 'sew-duo' }, ...cards.map((c) => c.node))), track, out, play);
  },

  queue(root) {
    const X = (n) => 54 + (n / 60) * 560, Y = (w) => 236 - (w / 30) * 212, out = live();
    const people = el('div', { class: 'sew-queue', 'aria-hidden': 'true' });
    const dot = el('circle', { r: 10, class: 'sew-dot' }), drop = el('line', { y2: 236, class: 'sew-drop' }), tag = el('text', { class: 'sew-tag', 'text-anchor': 'end' });
    const pts = Array.from({ length: 117 }, (_, i) => `${X(i / 2).toFixed(1)},${Y(calc.wait(i / 2)).toFixed(1)}`).join(' ');
    const chart = el('svg', { viewBox: '0 0 640 302', class: 'sew-chart', role: 'img', 'aria-label': '橫軸是每小時客人數，縱軸是平均排隊時間。四十幾位以前幾乎是平的，接近六十位時急速往上。' },
      ...grid([[236, '0'], [Y(10), '10 分'], [Y(20), '20 分'], [Y(30), '30 分']], 54, 620),
      el('polyline', { points: pts, class: 'sew-line' }), drop, dot, tag,
      ...[0, 15, 30, 45, 60].map((n) => el('text', { x: X(n), y: 260, 'text-anchor': 'middle', class: 'sew-tick', text: n })),
      el('text', { x: 620, y: 292, 'text-anchor': 'end', class: 'sew-tick', text: '每小時來幾位客人（做得完 60 杯）' }));
    const sl = slider('每小時平均來幾位客人', 6, 58, 1, 30, (v) => `${v} 位`, () => draw());
    const more = btn('再多來 2 位', () => { sl.set(Math.min(58, sl.value + 2)); draw(); }, 'is-main');
    function draw() {
      const n = sl.value, w = calc.wait(n), q = calc.line(n), k = Math.round(q);
      say(out, `每小時 ${n} 位：平均要先排 **${w.toFixed(1)} 分鐘**，隨時去看，平均有 **${q.toFixed(1)}** 個人在排。店員有 **${Math.round(calc.busy(n) * 100)}%** 的時間在忙。`);
      dot.setAttribute('cx', X(n)); dot.setAttribute('cy', Y(w));
      drop.setAttribute('x1', X(n)); drop.setAttribute('x2', X(n)); drop.setAttribute('y1', Y(w));
      tag.setAttribute('x', X(n) - 16); tag.setAttribute('y', Math.max(22, Y(w) + 5)); tag.textContent = `${w.toFixed(1)} 分鐘`;
      people.replaceChildren(el('span', { class: 'sew-shop', text: '店員' }), ...Array.from({ length: k }, () => el('i')), k ? '' : el('small', { text: '平均不到一個人在排' }));
      more.disabled = n >= 58;
      more.textContent = n >= 58 ? '再多就快排不完了' : '再多來 2 位';
    }
    guess(root, '一小時平均來 54 位，平均要先排多久？', ['不到 1 分鐘', '大約 3 分鐘', '大約 9 分鐘'], 2, () => { sl.set(54); draw(); })
      .append(pair([people, chart], [out, sl.node, row(more)]));
    draw();
  },

  next(root) {
    const words = [['下雨', 3.2], ['出太陽', 2.9], ['很冷', 2.1], ['停課', 1.2], ['下貓', -0.5]];
    const bars = el('div', { class: 'sew-bars' }), draws = el('div', { class: 'sew-draws', 'aria-live': 'polite' });
    const slot = el('b', { text: '＿＿＿' });
    let before = null, now = null;
    const p = () => calc.chance(words.map((w) => w[1]), sl.value);
    const sl = slider('溫度（抽得多隨性）', 0.1, 3, 0.1, 1, (v) => v.toFixed(1), () => draw());
    function draw() {
      const q = p();
      bars.replaceChildren(...words.map(([w, s], i) => el('div', { class: `is-w${i}` }, el('span', {}, w, el('small', { text: `${String(s).replace('-', '−')} 分` })), el('i', { style: `--w:${(q[i] * 100).toFixed(2)}%` }), el('b', { text: pct(q[i]) }))));
    }
    const chips = (d, name) => el('div', {}, el('p', { text: name }), el('ul', {}, ...d.w.map((i) => el('li', { class: `is-w${i}`, text: words[i][0] }))), el('small', { text: words.map(([w], i) => [w, d.w.filter((x) => x === i).length]).filter((x) => x[1]).map((x) => `${x[0]} ${x[1]} 次`).join('、') }));
    function ten() {
      const q = p(), got = [];
      for (let k = 0; k < 10; k++) { let r = Math.random(), i = 0; while (r > q[i] && i < q.length - 1) r -= q[i++]; got.push(i); }
      const t = sl.value.toFixed(1);
      if (now && now.t !== t) before = now;
      now = { t, w: got };
      slot.textContent = words[got[9]][0];
      draws.replaceChildren(chips(now, `溫度 ${t}，抽十次`), before ? chips(before, `剛才溫度 ${before.t}`) : '');
    }
    guess(root, '同一句話抽十次，十次會一樣嗎？', ['十次都一樣', '有些一樣，有些不一樣', '十次都不一樣'], 1, () => ten())
      .append(pair([el('p', { class: 'sew-chat' }, '明天可能會', slot), bars], [sl.node, row(btn('再抽十次', ten, 'is-main')), draws]), el('p', { class: 'sew-fine', text: '五個候選和分數是示範用的假資料。分數越高，越容易被抽中；五個機會加起來是 100%。' }));
    draw();
  },

  float(root) {
    const A = el('input', { type: 'text', inputmode: 'decimal', value: '0.1', 'aria-label': '第一個數', maxlength: 14 }), B = el('input', { type: 'text', inputmode: 'decimal', value: '0.2', 'aria-label': '第二個數', maxlength: 14 });
    const shown = el('b'), rows = el('dl', { class: 'sew-store' }), ruler = el('div'), out = live();
    const trim = (v) => { const s = calc.exact(v), i = s.search(/[1-9]/); return i < 0 || s.length <= i + 22 ? s : `${s.slice(0, i + 22)}…`; };
    const read = (t) => (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t.trim()) ? Number(t) : NaN);
    const off = (t, v) => { const d = calc.steps(t, v, calc.ulp(v || 1)); return d === 0 ? ['剛剛好', 'is-ok'] : d > 0 ? ['存的少了一點點', 'is-bad'] : ['存的多了一點點', 'is-bad']; };
    function draw() {
      const a = read(A.value), b = read(B.value), r = a + b;
      if (![a, b].every((v) => v === 0 || (Math.abs(v) >= 1e-6 && Math.abs(v) <= 1e6))) {
        say(out, '請輸入像 0.7 或 12.5 這樣的數字，大小在一百萬分之一到一百萬之間。');
        rows.replaceChildren(); ruler.replaceChildren(); shown.textContent = '？'; return;
      }
      shown.textContent = String(r);
      rows.replaceChildren(...[[A.value.trim(), a], [B.value.trim(), b]].map(([t, v]) => { const [m, c] = off(t, v); return el('div', {}, el('dt', { text: `你打的 ${t}` }), el('dd', {}, el('code', { text: trim(v) }), el('span', { class: c, text: m }))); }));
      const mind = calc.plus(A.value, B.value);
      if (r === 0) { ruler.replaceChildren(); say(out, '相加剛好是 0，沒有誤差可以看。'); return; }
      const u = calc.ulp(r), X = (d) => 320 + Math.max(-2.3, Math.min(2.3, d)) * 118;
      const dm = calc.steps(mind, r, u), dt = calc.steps(calc.plus(calc.exact(a), calc.exact(b)), r, u), same = dm === 0 && dt === 0;
      const mark = (d, y, t, c, right) => el('g', { class: c }, el('line', { x1: X(d), x2: X(d), y1: y - 14, y2: 118 }), el('circle', { cx: X(d), cy: 118, r: 7 }), el('text', { x: X(d) + (right ? 9 : -9), y, 'text-anchor': right ? 'start' : 'end', text: t }));
      ruler.replaceChildren(el('svg', { viewBox: '0 0 640 212', class: 'sew-ruler', role: 'img', 'aria-label': '一把放得很大的尺，每一格是一個電腦存得下的數。兩個數相加的結果落在刻度之間，電腦只好挑最近的一格。' },
        el('line', { x1: 14, x2: 626, y1: 118, y2: 118, class: 'sew-axis' }),
        ...[-2, -1, 0, 1, 2].map((d) => el('line', { x1: X(d), x2: X(d), y1: 104, y2: 134, class: d ? 'sew-axis' : 'sew-axis is-hit' })),
        el('circle', { cx: X(0), cy: 118, r: 11, class: 'sew-hit' }),
        same ? null : mark(dm, 26, `心裡算的 ${mind.length > 12 ? '答案' : mind}`, 'sew-mark is-mind', dm > dt || X(dm) < 170),
        same || Math.abs(dm - dt) < 0.02 ? null : mark(dt, 66, '兩個存好的數真正相加', 'sew-mark is-true', dm <= dt),
        el('text', { x: X(0), y: 162, 'text-anchor': 'middle', class: 'sew-tag', text: '電腦挑了這一格' }),
        el('text', { x: 320, y: 198, 'text-anchor': 'middle', class: 'sew-tick', text: '每一條刻度是一個存得下的數，刻度之間的數存不下' })));
      const tie = Math.abs(Math.abs(dt) - 0.5) < 1e-6;
      say(out, `畫面會印出 **${r}**。` + (same ? '心裡算的、電腦存的，剛好是同一格，一點都沒有差。' : Number(mind) === r ? `存的和 ${mind} 差一點點，可是電腦裡的 ${mind} 也是這一格，所以印得整整齊齊。` : `電腦裡的 ${mind} 是隔壁那一格，所以印不出整齊的 ${mind}。${tie ? '而且真正相加的結果剛好卡在兩格正中間，左右一樣近，只能照規定挑一邊。' : ''}`));
    }
    const fill = (a, b) => btn(`${a} ＋ ${b}`, () => { A.value = a; B.value = b; draw(); });
    [A, B].forEach((i) => i.addEventListener('input', draw));
    guess(root, '0.5 和 0.7，哪一個電腦存得剛剛好？', ['0.5', '0.7', '兩個都剛好'], 0, () => { A.value = '0.5'; B.value = '0.7'; draw(); })
      .append(pair([el('div', { class: 'sew-sum' }, A, '＋', B, '＝', shown), ruler], [row(fill('0.1', '0.2'), fill('0.5', '0.7'), fill('0.5', '0.25'), fill('0.1', '0.7')), rows, out]));
  },

  tail(root) {
    const seats = el('div', { class: 'sew-seats', 'aria-hidden': 'true' }), trips = el('div', { class: 'sew-trips', 'aria-hidden': 'true' }), out = live(), did = live();
    const n = slider('要幾個人到齊', 1, 200, 1, 100, (v) => `${v} 個人`, () => reset()), q = slider('每個人遲到的機會', 0.1, 5, 0.1, 1, (v) => `${v}%`, () => reset());
    const two = toggle('每個位子找兩個人，有一個準時就算', () => reset());
    let hist = [];
    const go = () => Array.from({ length: n.value }, () => Math.random() * 100 < q.value && (!two.on || Math.random() * 100 < q.value));
    const paint = (s) => seats.replaceChildren(...s.map((late) => el('i', { class: late ? 'is-late' : '' })));
    function theory() {
      const p = calc.onTime(n.value, q.value / 100, two.on);
      say(out, `**${n.value}** 個位子全部準時的機會是 **${pct(p)}**。${two.on ? `兩個人要剛好都遲到，這個位子才算遲到，機會從 ${q.value}% 變成 ${+(q.value * q.value / 100).toPrecision(2)}%。` : ''}`);
    }
    function reset() { hist = []; trips.replaceChildren(); did.textContent = ''; paint(Array(n.value).fill(false)); theory(); }
    function once() {
      const s = go(), late = s.filter(Boolean).length;
      hist.push(late > 0); paint(s); tally(late ? `這一次有 **${late}** 個位子遲到，全部的人都得等。` : '這一次**全部準時**，出發！');
    }
    function many() {
      let s;
      for (let i = 0; i < 100; i++) { s = go(); hist.push(s.some(Boolean)); }
      paint(s); tally('');
    }
    function tally(t) {
      if (hist.length > 1000) hist = hist.slice(-1000);
      trips.replaceChildren(...hist.slice(-100).map((x) => el('i', { class: x ? 'is-late' : 'is-ok' })));
      const ok = hist.filter((x) => !x).length;
      say(did, `${t}一共約了 ${num(hist.length)} 次，**${num(ok)}** 次全部準時（${Math.round((ok / hist.length) * 100)}%）。`);
    }
    guess(root, '一百個人全部準時的機會，有沒有一半？', ['超過一半', '差不多一半', '不到一半'], 2, () => reset())
      .append(pair([seats, row(btn('約一次看看', once, 'is-main'), btn('連續約一百次', many)), did, trips], [out, n.node, q.node, two.node, el('p', { class: 'sew-fine', text: '假設每個人遲到的原因互不相干。' })]));
    reset();
  },

  tests(root) {
    const out = live(), dots = el('div', { class: 'sew-k', 'aria-hidden': 'true' }, ...Array.from({ length: 1000 }, () => el('i'))), cap = el('p', { class: 'sew-fine' });
    const sl = slider('一共測幾次，全部通過', 1, 7, 0.1, 3, (v) => `${num(Math.round(10 ** v))} 次`, () => draw());
    function draw() {
      const n = Math.round(10 ** sl.value), q = calc.upper(n), per = q * 10, k = Math.min(1000, Math.ceil(per - 1e-9));
      let base = 1000;
      while (q / 100 * base < 0.95) base *= 10;
      const m = q / 100 * base;
      say(out, `${num(n)} 次全部通過，只能說失敗率大概不超過 **${+q.toPrecision(3)}%**，也就是每 ${num(base)} 次最多約 **${m < 10 ? +m.toFixed(1) : num(Math.ceil(m - 1e-9))}** 次。`);
      [...dots.children].forEach((d, i) => { d.className = i < (per >= 0.95 ? k : 0) ? 'is-late' : ''; });
      cap.textContent = per >= 0.95 ? '一點代表真的用一次，一共一千次。紅點是「還說不準、最多可能出事」的次數。' : '一千次裡，最多可能出事的次數已經不到一次，所以沒有紅點。';
    }
    guess(root, '測一千次都沒事，出事的機會最多還可能有多少？', ['大約萬分之一', '大約千分之一', '大約千分之三'], 2, () => { sl.set(3); draw(); })
      .append(pair([dots, cap], [out, sl.node, row(btn('1,000 次', () => { sl.set(3); draw(); }), btn('10,000 次', () => { sl.set(4); draw(); }), btn('1,000,000 次', () => { sl.set(6); draw(); })), el('p', { class: 'sew-fine', text: '真正的失敗率要是比這還高，全部通過的機會就不到 5%。真正的失敗率也可能低得多。' })]));
    draw();
  },

  clock(root) {
    const who = ['小安', '小貝', '小晨'], X = [110, 320, 530], out = live(), pic = el('div', { class: 'sew-time' }), acts = el('div', { class: 'sew-trio' });
    let c, ev, box, busy = false;
    const add = (i, kind, from) => { const e = { i, v: c[i], y: ev.length, kind, from }; ev.push(e); return e; };
    const act = (i) => { c[i]++; add(i, 'do'); say(out, `${who[i]}做了一件事，數字加 1，變成 **${c[i]}**。`); draw(); };
    const send = (i, o) => { c[i]++; const e = add(i, 'send'); box.push({ e, o }); say(out, `${who[i]}傳訊息給${who[o]}，自己先加 1，再把 **${c[i]}** 附在訊息上。`); draw(); };
    const take = (m) => { const old = c[m.o]; c[m.o] = calc.take(old, m.e.v); box.splice(box.indexOf(m), 1); add(m.o, 'take', m.e); say(out, `${who[m.o]}收到${who[m.e.i]}的訊息：自己是 ${old}，訊息附 ${m.e.v}，取大的再加 1，變成 **${c[m.o]}**。`); draw(); };
    const reset = () => { c = [0, 0, 0]; ev = []; box = []; say(out, '三個人都從 0 開始。按下面的按鈕，讓事情發生。'); draw(); };
    function draw() {
      const H = Math.max(3, ev.length) * 46 + 74, Y = (y) => 78 + y * 46;
      pic.replaceChildren(el('svg', { viewBox: `0 0 640 ${H}`, class: 'sew-lanes', role: 'img', 'aria-label': `時間由上往下走。${who.map((w, i) => `${w}目前是 ${c[i]}`).join('，')}。` },
        ...who.flatMap((w, i) => [el('line', { x1: X[i], x2: X[i], y1: 44, y2: H - 6, class: 'sew-lane' }), el('text', { x: X[i], y: 26, 'text-anchor': 'middle', class: 'sew-tag', text: w })]),
        ...ev.filter((e) => e.from).map((e) => { const x1 = X[e.from.i], x2 = X[e.i], y1 = Y(e.from.y), y2 = Y(e.y), s = Math.sign(x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, ex = x2 - ux * 21, ey = y2 - uy * 21;
          return el('g', { class: 'sew-msg' }, el('line', { x1: x1 + ux * 18, y1: y1 + uy * 18, x2: ex, y2: ey }), el('path', { d: `M${ex} ${ey}l${-ux * 12 - uy * 6} ${-uy * 12 + ux * 6}M${ex} ${ey}l${-ux * 12 + uy * 6} ${-uy * 12 - ux * 6}` }), s ? null : null); }),
        ...ev.map((e) => el('g', { class: `sew-node is-${e.kind}` }, el('circle', { cx: X[e.i], cy: Y(e.y), r: 17 }), el('text', { x: X[e.i], y: Y(e.y) + 6, 'text-anchor': 'middle', text: e.v })))));
      const full = ev.length >= 14;
      acts.replaceChildren(...who.map((w, i) => el('div', {}, el('b', { text: `${w}：${c[i]}` }),
        ...box.filter((m) => m.o === i).map((m) => btn(`收下${who[m.e.i]}的訊息（${m.e.v}）`, () => take(m), 'is-main')),
        full ? null : btn('做一件事', () => act(i)), full ? null : btn(`傳給${who[(i + 1) % 3]}`, () => send(i, (i + 1) % 3)))));
      acts.classList.toggle('is-busy', busy);
      if (full && !busy) out.append('（畫面滿了，按「重來」再玩一次。）');
    }
    guess(root, '小安做三件事，再傳訊息給小貝。小貝本來是 0，收下訊息之後，數字會變成多少？', ['1', '4', '5'], 2, async () => {
      busy = true; reset();
      for (const f of [() => act(0), () => act(0), () => act(0), () => send(0, 1), () => take(box[0])]) { await pause(750); f(); }
      busy = false; draw();
      say(out, '小安做三件事，數字走到 3；傳訊息再加 1，附上 4。小貝自己是 0，取大的 4 再加 1，變成 **5**。所以小貝之後做的每一件事，數字都會比那則訊息大。');
    }).append(el('div', { class: 'sew-clock' }, pic, out, acts, row(btn('重來', () => { if (!busy) reset(); }))));
    reset();
  },

  vote(root) {
    const names = [...'甲乙丙丁戊己庚'], stage = el('div', { class: 'sew-vote' });
    const mach = (i, t, cls, fn) => el(fn ? 'button' : 'span', { type: fn ? 'button' : null, class: `sew-m ${cls}`, onclick: fn || null }, el('b', { text: names[i] }), el('small', { text: t }));
    const bar = (label, k, n, need, cls, u = '票') => el('div', { class: `sew-need ${cls} ${k >= need ? 'is-pass' : ''}` }, el('span', { text: label }), el('div', { style: `--n:${n}` }, ...Array.from({ length: n }, (_, i) => el('i', { class: i < k ? 'is-on' : '' })), el('em', { style: `--at:${need / n * 100}%`, text: u === '票' ? `${need} 票過關` : `過半要 ${need} 台` })), el('b', { text: `${k} ${u}` }));
    function crash(n = 5, dead = new Set()) {
      const need = calc.major(n), a = n - dead.size, out = live();
      say(out, a >= need ? `還有 **${a}** 台活著，過半需要 **${need}** 台，**人數夠**。只要這幾台彼此連得上、選得出組長，就能繼續做決定。` : `只剩 **${a}** 台，過半需要 **${need}** 台。**停下來，寧可不答，也不亂答。**`);
      stage.replaceChildren(el('p', { class: 'sew-task', text: '點電腦讓它當機，看剩下的還湊不湊得到過半數。' }),
        el('div', { class: 'sew-ms' }, ...names.slice(0, n).map((_, i) => mach(i, dead.has(i) ? '當機' : '活著', dead.has(i) ? 'is-dead' : 'is-live', () => { dead.has(i) ? dead.delete(i) : dead.add(i); crash(n, dead); stage.querySelectorAll('.sew-m')[i].focus(); }))),
        bar('活著', a, n, need, 'is-a', '台'), out, choice(['3 台', '4 台', '5 台', '7 台'], [3, 4, 5, 7].indexOf(n), (i) => crash([3, 4, 5, 7][i]), '一共幾台').node, el('p', { class: 'sew-fine', text: '4 台和 3 台，能容忍的故障數一樣嗎？試試看。' }));
    }
    /* 甲、乙、丙先同意 A 案，三票過半。准不准改口，決定 B 案湊不湊得到三票 */
    function flip(v = ['A', 'A', 'A', '', ''], free = true, note = '') {
      const n = v.filter((x) => x === 'B').length, turn = [0, 1, 2].filter((i) => v[i] === 'B').map((i) => names[i]).join('、'), out = live();
      say(out, note + (n >= 3 ? `A 案先拿到三票，宣布通過；B 案現在也有 **${n}** 票。**兩個相反的答案都過半了。**問題出在${turn}：答應過 A 案，又改投 B 案。` : !free && n === 2 ? 'B 案只拿得到丁、戊 **2** 票，**過不了半數**。五台裡要湊三票，一定會碰到答應過 A 案的那三台。' : `A 案已經通過。B 案有 **${n}** 票，還差 **${3 - n}** 票。`));
      stage.replaceChildren(el('p', { class: 'sew-task', text: '甲、乙、丙投了 A 案，三票過半，A 案宣布通過。你來搗蛋：讓 B 案也過半。' }),
        el('div', { class: 'sew-ms' }, ...v.map((x, i) => mach(i, x ? `${x} 案` : '還沒投', x === 'B' ? 'is-b' : x ? 'is-a' : '', () => {
          const w = [...v]; let t = '';
          if (w[i] === 'B') w[i] = i < 3 ? 'A' : ''; else if (i < 3 && !free) t = `${names[i]}答應過 A 案，不能改口。`; else w[i] = 'B';
          flip(w, free, t); stage.querySelectorAll('.sew-m')[i].focus();
        }))),
        bar('A 案', 3, 5, 3, 'is-a'), bar('B 案', n, 5, 3, 'is-b'), out, choice(['可以改口', '投過就不能改'], free ? 0 : 1, (i) => flip(undefined, !i), '規矩').node);
    }
    /* 丙對兩邊都說同意。誠實的四台各投一票，丙兩邊各一票，加起來 6 票 */
    function lie(v = ['A', 'A', '', 'A', 'A'], need = 3) {
      const a = v.filter((x) => x === 'A').length + 1, b = v.filter((x) => x === 'B').length + 1, out = live(), win = a >= need && b >= need ? '' : a >= need ? 'A 案' : b >= need ? 'B 案' : '';
      say(out, (a >= need && b >= need ? '**兩案都過關，答案互相矛盾。**丙對兩邊說了不一樣的話，兩邊都以為自己過半。' : win ? `只有 ${win}過關。` : '誰也沒過關，寧可不答。') + (need === 4 ? '兩案要同時過關，得有 8 票。誠實的四台各投一票，丙兩邊各投一票，加起來只有 6 票，怎麼換都湊不到。' : ''));
      stage.replaceChildren(el('p', { class: 'sew-task', text: '丙會說謊：對 A 案的人說投 A，對 B 案的人說投 B。你來安排另外四台，讓兩案同時過關。' }),
        el('div', { class: 'sew-ms' }, ...v.map((x, i) => (i === 2 ? mach(2, '說謊', 'is-liar') : mach(i, `${x} 案`, x === 'B' ? 'is-b' : 'is-a', () => { const w = [...v]; w[i] = x === 'A' ? 'B' : 'A'; lie(w, need); stage.querySelectorAll('.sew-m')[i].focus(); })))),
        bar('A 案', a, 5, need, 'is-a'), bar('B 案', b, 5, need, 'is-b'), out, choice(['3 票就過關', '4 票才過關'], need - 3, (i) => lie(v, 3 + i), '門檻').node);
    }
    const tabs = choice(['有人當機', '有人改口', '有人說謊'], 0, (i) => [() => crash(), () => flip(), () => lie()][i](), '三種麻煩');
    tabs.node.classList.add('is-tabs');
    guess(root, '五台裡當掉幾台，就湊不到過半數？', ['2 台', '3 台', '4 台'], 1, () => crash(5, new Set([2, 3, 4]))).append(tabs.node, stage);
  },

  collatz(root) {
    const input = el('input', { type: 'number', min: 1, max: 9999999, value: 27, 'aria-label': '起始數字', inputmode: 'numeric' }), out = live(), pic = el('div'), hist = el('p', { class: 'sew-fine' }), log = new Map();
    let run = 0;
    async function go(v) {
      if (v) input.value = v;
      const n = Number(input.value), id = ++run;
      if (!Number.isInteger(n) || n < 1 || n > 9999999) { say(out, '請輸入 1 到 9,999,999 的正整數。'); pic.replaceChildren(); return; }
      if (n === 1) { say(out, '起點已經是 1，這一次不用走。'); pic.replaceChildren(); return; }
      const a = calc.collatz(n), m = Math.max(...a), top = Math.ceil(Math.log10(m)), X = (i) => 74 + (i / (a.length - 1)) * 546, Y = (v2) => 262 - (Math.log10(v2) / top) * 236;
      const line = el('polyline', { class: 'sew-line' }), dot = el('circle', { r: 8, class: 'sew-dot' }), marks = Array.from({ length: top + 1 }, (_, i) => [Y(10 ** i), num(10 ** i)]).filter((_, i) => top < 6 || i % 2 === 0);
      pic.replaceChildren(el('svg', { viewBox: '0 0 640 290', class: 'sew-chart', role: 'img', 'aria-label': `從 ${n} 開始，走 ${a.length - 1} 步回到 1，途中最高到 ${m}` }, ...grid(marks, 74, 620), line, dot, el('text', { x: 620, y: 284, 'text-anchor': 'end', class: 'sew-tick', text: `一共 ${num(a.length - 1)} 步；高度壓縮過，每一格是十倍` })));
      const show = (k) => { line.setAttribute('points', a.slice(0, k + 1).map((v2, i) => `${X(i).toFixed(1)},${Y(v2).toFixed(1)}`).join(' ')); dot.setAttribute('cx', X(k)); dot.setAttribute('cy', Y(a[k])); };
      if (!calm()) {
        const t0 = performance.now(), T = Math.min(3200, 500 + a.length * 26);
        for (let t = 0; t < 1;) {
          t = Math.min(1, (await new Promise(requestAnimationFrame) - t0) / T);
          if (id !== run) return;
          const k = Math.max(0, Math.round(t * (a.length - 1)));
          show(k); say(out, `第 ${k} 步，走到 **${num(a[k])}**`);
        }
      }
      show(a.length - 1);
      say(out, `${num(n)} 走了 **${num(a.length - 1)}** 步回到 1，途中最高到過 **${num(m)}**。`);
      log.set(n, a.length - 1);
      hist.textContent = `你試過：${[...log].slice(-8).map(([x, s]) => `${num(x)}（${s} 步）`).join('、')}`;
    }
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    guess(root, '從 27 開始，會怎麼走？', ['一路往下掉到 1', '先衝過一千，再掉回 1', '永遠到不了 1'], 1, () => go(27))
      .append(pair([pic], [out, el('div', { class: 'sew-row' }, input, btn('開始走', () => go(), 'is-main')), row(btn('6', () => go(6)), btn('97', () => go(97)), btn('隨便給一個', () => go(Math.floor(Math.random() * 99999) + 2))), hist]));
  },

  cages(root) {
    const rules = ['先讓你做，出事再說', '貓籠一律不能當動物籠', '可以當動物籠，但不准放東西', '什麼動物都收的籠子，才能當'], ops = ['拿出一隻', '放一隻狗進去'];
    /* 每種規矩 × 每個動作：[第一步, 第二步, 白話, Java]；1＝通過、0＝還沒執行就被擋、-1＝執行的那一刻出錯、null＝輪不到 */
    const T = [
      [[1, 1, '沒問題。拿出來的一定是動物。', 'Animal[]：編譯通過。'], [1, -1, '先讓你放，放下去才發現不對，程式當場出錯。', 'Animal[]：編譯通過，執行時丟出 ArrayStoreException。檢查留到了最後一刻。']],
      [[0, null, '第一步就被擋：一籠貓，不能當成一籠動物。其實只拿不放是安全的，但這條規矩從嚴。', 'List<Animal>：編譯失敗，List<Cat> 不能當成 List<Animal>。'], [0, null, '第一步就被擋，輪不到放狗。', 'List<Animal>：編譯失敗，List<Cat> 不能當成 List<Animal>。']],
      [[1, 1, '沒問題。不知道裡面裝的是哪一種動物，但拿出來的一定是動物。', 'List<? extends Animal>：編譯通過。'], [1, 0, '還沒執行就被擋：這籠可能只收貓，不讓你放狗。', 'List<? extends Animal>：編譯失敗。這不等於完全唯讀：要清空、要放 null，編譯器不會擋。']],
      [[0, null, '一籠貓只收貓，第一步就被擋。換成一籠動物可以過，但拿出來的時候，電腦只知道它是「某個東西」。', 'List<? super Animal>：編譯失敗，List<Cat> 不合條件。換成 List<Animal> 可以過，拿出來只知道是 Object。'], [0, null, '一籠貓只收貓，第一步就被擋。換成一籠動物，放狗就沒問題。', 'List<? super Animal>：編譯失敗，List<Cat> 不合條件。換成 List<Animal> 就可以放。']],
    ];
    let r = 0, o = 1;
    const pic = el('div'), steps = el('ol', { class: 'sew-gate' }), out = live(), code = el('p', { class: 'sew-code' });
    const cat = (x, y, k = 1) => el('g', { class: 'sew-cat', transform: `translate(${x} ${y}) scale(${k})` }, el('path', { d: 'M-30 -14L-26 -44L-8 -28Q0 -31 8 -28L26 -44L30 -14Q36 2 26 16Q14 30 0 30Q-14 30 -26 16Q-36 2 -30 -14Z' }), el('path', { class: 'is-ink', d: 'M-13 -4v7M13 -4v7M-4 9h8L0 13ZM0 13q-6 8 -12 3M0 13q6 8 12 3M-40 6l16 3M-40 18l16 -3M40 6l-16 3M40 18l-16 -3' }));
    const dog = (x, y, k = 1) => el('g', { class: 'sew-dog', transform: `translate(${x} ${y}) scale(${k})` }, el('path', { d: 'M-26 -22Q0 -38 26 -22Q34 0 24 18Q14 32 0 32Q-14 32 -24 18Q-34 0 -26 -22Z' }), el('path', { class: 'is-ear', d: 'M-26 -24Q-46 -22 -44 6Q-42 18 -32 12Q-26 2 -26 -24ZM26 -24Q46 -22 44 6Q42 18 32 12Q26 2 26 -24Z' }), el('path', { class: 'is-ink', d: 'M-11 -6v6M11 -6v6M-7 8h14L0 15ZM0 15v5M0 20q-7 7 -13 1M0 20q7 7 13 1' }));
    function draw() {
      const [a, b, t, j] = T[r][o], bars = Array.from({ length: 9 }, (_, i) => 60 + i * 26);
      const sign = a ? '一籠動物' : '一籠貓';
      pic.replaceChildren(el('svg', { viewBox: '0 0 640 300', class: 'sew-cage', role: 'img', 'aria-label': `籠子裡有一隻貓，牌子寫著${sign}。${t}` },
        el('path', { class: 'sew-cagebox', d: 'M48 268V96Q48 60 84 60H244Q280 60 280 96V268Z' }), b === 1 && o === 0 ? null : cat(164, 196, 1.25),
        ...bars.map((x) => el('line', { x1: x, x2: x, y1: 62, y2: 266, class: 'sew-bar' })), el('line', { x1: 40, x2: 288, y1: 268, y2: 268, class: 'sew-base' }),
        el('g', { class: `sew-sign ${a ? 'is-new' : ''}` }, el('rect', { x: 92, y: 16, width: 144, height: 42, rx: 8 }), el('text', { x: 164, y: 44, 'text-anchor': 'middle', text: sign })),
        o === 0 ? (b === 1 ? el('g', {}, cat(470, 176, 1.35), el('path', { class: 'sew-move', d: 'M300 176H392M378 164L394 176L378 188' })) : null) : el('g', { class: b === null ? 'is-dim' : '' }, dog(498, 176, 1.35), el('path', { class: 'sew-move', d: b === -1 ? 'M436 176H300M316 164L298 176L316 188' : 'M436 176H372M388 164L370 176L388 188' })),
        b === 0 || a === 0 ? el('g', { class: 'sew-stop' }, el('line', { x1: 344, x2: 344, y1: 84, y2: 266 }), el('text', { x: 344, y: 70, 'text-anchor': 'middle', text: '還沒執行就被擋' })) : null,
        b === -1 ? el('g', { class: 'sew-stop' }, el('path', { class: 'is-bolt', d: 'M296 108L268 152H288L276 196L320 144H298L312 108Z' }), el('text', { x: 372, y: 96, 'text-anchor': 'middle', text: '放下去才出錯' })) : null,
        b === 1 ? el('text', { x: 470, y: 270, 'text-anchor': 'middle', class: 'sew-fineok', text: '拿到的一定是動物' }) : null));
      const word = (x) => (x === 1 ? ['通過', 'is-ok'] : x === 0 ? ['還沒執行就被擋', 'is-bad'] : x === -1 ? ['執行的那一刻出錯', 'is-bad'] : ['輪不到', '']);
      steps.replaceChildren(...[['把一籠貓當成一籠動物', a], [ops[o], b]].map(([n, x]) => { const [w, c] = word(x); return el('li', { class: c }, el('span', { text: n }), el('b', { text: w })); }));
      say(out, t); code.textContent = `用 Java 寫：${j}`;
    }
    const R = choice(rules, 0, (i) => { r = i; draw(); }, '規矩'), O = choice(ops, 1, (i) => { o = i; draw(); }, '你要做的事');
    guess(root, '把一籠貓當成一籠動物，再放一隻狗進去。電腦的規矩要是「先讓你做，出事再說」，會在哪一刻攔你？', ['說它是一籠動物的時候', '把狗放進去的時候', '從頭到尾都不攔'], 1, draw)
      .append(pair([pic, steps, out, code], [el('p', { class: 'sew-task', text: '換一條規矩：一籠貓，可以當成一籠動物嗎？' }), R.node, el('p', { class: 'sew-task', text: '你要做的事' }), O.node]));
  },
};

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-sew]').forEach((n) => {
    if (!W[n.dataset.sew]) return;
    n.replaceChildren();
    W[n.dataset.sew](n);
    n.classList.add('is-ready');
  });
}
