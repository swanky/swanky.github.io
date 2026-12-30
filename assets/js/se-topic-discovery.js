// 主題頁「需求與成效」：上半部先猜再看的八個真實案例，和練習「要找幾個人，才看得出來」。
// 題目的文字都在 _data/se_topics/discovery.yml；這裡的 RAW 是原文的人數或比例，tests/se-topic-discovery.test.mjs 會核對兩邊一致。
// 練習是真的抽籤：hundred() 用程式扮兩群人，照設定的機率一個一個抽，再用同一個公式判斷有沒有差。

/* 原文的數字：[有做到的, 全部]。people 換算成每 1,000 人，index 換算成左邊那一版的百分之幾 */
export const RAW = {
  obama: { a: [3261, 51864], b: [4996, 51696] },
  organ: { a: [3858, 135537], b: [2879, 133990] },
  sms: { a: [284, 2566], b: [206, 2445] },
  title: { a: [1, 1], b: [1.12, 1] },
  coupon: { a: [1, 1], b: [0.1, 1] },
  stars: { a: [1, 1], b: [0.1, 1] },
  bug: { a: [1, 1], b: [1.3, 1] },
  metr: { a: [1, 1], b: [1.19, 1] },
};
export const show = ([x, n], kind) => Math.round(x / n * (kind === 'people' ? 1000 : 100));

/* 可以重來的亂數：同一個 seed，抽出來的一樣 */
export const rng = (seed) => { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
/* 兩邊各 n 人，做到的有 a 個和 b 個。差幾個標準誤；超過 1.96 就說「有差」，兩版一樣時大約 5% 會看走眼 */
export const zed = (a, b, n) => { const p = (a + b) / (2 * n); return p === 0 || p === 1 ? 0 : (b - a) / n / Math.sqrt(2 * p * (1 - p) / n); };
/* 做一次試驗。looks＝平均分成幾次看；一看到有差就停 */
export const once = (rand, p, q, n, looks = 1) => {
  let a = 0, b = 0, k = 0;
  for (let i = 1; i <= looks; i++) {
    for (const to = Math.round(n * i / looks); k < to; k++) { if (rand() < p) a++; if (rand() < q) b++; }
    const z = zed(a, b, k);
    if (Math.abs(z) > 1.96) return { hit: true, up: z > 0, at: i };
  }
  return { hit: false, at: looks };
};
/* 同樣的試驗做 times 次。real＝兩版真的有差（1 看對、-1 看反、0 看不出來），same＝兩版其實一樣（1 看走眼） */
export const hundred = (seed, { p, q, n, looks }, times = 100) => {
  const rand = rng(seed), run = (x, y) => Array.from({ length: times }, () => once(rand, x, y, n, looks));
  return { real: run(p, q).map((r) => (!r.hit ? 0 : r.up === q > p ? 1 : -1)), same: run(p, p).map((r) => +r.hit) };
};
/* 一個班分兩邊，兩邊看到的一模一樣：純粹碰巧會差多少 */
export const klass = (rand, n = 15, p = .3) => [0, 1].map(() => Array.from({ length: n }, () => rand() < p));
/* 每邊大約要幾人：兩版一樣時 5% 看走眼，真的有差時八成看得出來。兩邊人數一樣、最後只看一次才成立。
   人很少時這個算法會低估，所以最少 30 人；每邊 400 人以內的設定，測試都一種一種算過，實際機率在七成六以上 */
export const need = (p, q) => Math.max(30, Math.ceil(7.849 * (p * (1 - p) + q * (1 - q)) / (p - q) ** 2));

/* ── 畫面 ── */
const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`), num = (n) => n.toLocaleString('en-US');
  const ga = (more) => { if (window.gtag) window.gtag('event', 'se_topic_play', { topic: 'discovery', ...more }); };
  const narrow = matchMedia('(max-width: 1239px)');
  const T = JSON.parse($('tries').textContent), box = { a: document.querySelector('[data-side="a"]'), b: document.querySelector('[data-side="b"]') };
  /* 看過答案的題目 → 猜哪一邊；第一題是示範 */
  const seen = new Map([[T[0].id, 'demo']]);
  let now = T[0].id;
  const dots = (c, n) => Array.from({ length: n }, (_, k) => (c.kind === 'people' ? [k % 40 * 10 + 5, Math.floor(k / 40) * 10 + 5, 4.1] : [Math.floor(k / 10) * 25 + 12.5, 237.5 - k % 10 * 25, 9.6])).map(([x, y, r], k) => `<circle cx="${x}" cy="${y}" r="${r}" style="animation-delay:${k * (c.kind === 'people' ? 9 : 6)}ms"/>`).join('');
  const how = () => {
    const c = T.find((x) => x.id === now);
    $('diff').querySelector('div').innerHTML = `<section><h4>怎麼做的</h4><p>${esc(c.how)}</p><h5>數字怎麼來</h5><p>${esc(c.calc)}</p></section><section><h4>要注意的地方</h4><p>${esc(c.limit)}</p><h5>出處</h5>${c.src.map((s) => `<p><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></p>`).join('')}</section>`;
  };
  const draw = (fresh) => {
    const c = T.find((x) => x.id === now), open = seen.has(now), mine = seen.get(now), left = T.find((x) => !seen.has(x.id));
    $('ask').textContent = c.q;
    for (const s of ['a', 'b']) {
      const v = c[s], x = box[s], n = x.querySelector('.duo__n'), ppl = c.kind === 'people';
      x.querySelector('[data-h]').textContent = v.t; x.querySelector('[data-d]').textContent = v.d; x.querySelector('.me').hidden = mine !== s;
      n.hidden = !open; n.classList.toggle('win', c.win === s); n.querySelector('b').textContent = open ? v.n : ''; n.querySelector('[data-u]').textContent = c.u; n.querySelector('[data-p]').textContent = c.per;
      const g = x.querySelector('.gs'); g.hidden = open; g.setAttribute('aria-label', `我猜這邊：${v.t}`);
      all('.mk', x).forEach((m) => m.classList.toggle('on', m.dataset.m === now));
      const d = x.querySelector('.dt'), o = d.querySelector('.dt__o');
      x.classList.toggle('low', !!c.low); d.classList.toggle('over', !ppl && open && v.n > 100);
      d.querySelector('.dt__b').setAttribute('d', ppl ? 'M0 0h400v250H0z' : 'M0 0h250v250H0z'); d.querySelector('.dt__b').setAttribute('fill', `url(#${ppl ? 'dotp' : 'doti'})`);
      o.classList.toggle('pop', !!fresh); o.innerHTML = open ? dots(c, v.n) : '';
      x.querySelector('[data-cap]').textContent = ppl ? '一點是一個人，共 1,000 個' : v.n > 100 && open ? '虛線以外，是多出來的' : s === 'a' ? '100 個點，就是 100%' : '一點，是第一版的 1%';
    }
    $('say').textContent = open ? c.say : '先猜一邊，再看結果。';
    $('diff').hidden = !open; if (!open) $('diff').open = false; if ($('diff').open) how();
    const nx = $('nextTry'); nx.hidden = !open; nx.textContent = left ? `下一題：${left.t}` : '猜完了，往下走那座橋'; nx.dataset.next = left ? left.id : 'end';
    all('[data-try]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.try === now); const m = seen.get(b.dataset.try), w = T.find((x) => x.id === b.dataset.try).win; b.firstElementChild.className = !m ? '' : m === 'demo' ? 'demo' : m === w ? 'yes' : 'no'; });
    const g = [...seen].filter(([, m]) => m !== 'demo'), ok = g.filter(([id, m]) => T.find((x) => x.id === id).win === m).length;
    $('score').textContent = !g.length ? '第一題先給你看答案，後面七題換你猜。' : g.length < T.length - 1 ? `猜了 ${g.length} 題，對 ${ok} 題。` : `七題對 ${ok} 題。亂猜平均對三題半。`;
  };
  const go = (id) => { now = id; draw(); if (narrow.matches) $('ask').scrollIntoView(); };
  $('diff').addEventListener('toggle', () => { if ($('diff').open) how(); });
  draw();

  /* 要找幾個人，才看得出來 */
  const SIZES = [30, 200, 500, 1500, 5000], set = { p: 11, q: 8, n: 500, looks: 1 };
  let res = null, own = false;
  /* own＝自己改過數字；沒改過，複製出去的那一頁就留空格，免得把練習的數字當成自己的。希望變成的，一定比現在少 */
  const can = (k, by) => { const n = { ...set, [k]: set[k] + by }; return n.q >= 1 && n.p <= 60 && n.q < n.p; };
  const page = () => `下一個功能的一頁判斷\n\n為誰做：＿＿。他上一次碰到這個麻煩，是＿＿\n他現在怎麼處理：＿＿\n我們賭的是：做＿＿，會讓＿＿\n怎樣算有用：＿＿除以＿＿。現在每 100 人有 ${own ? set.p : '＿＿'} 個，希望變成 ${own ? set.q : '＿＿'} 個\n不可以變差的：＿＿，最多到＿＿\n先用什麼便宜的方法試：＿＿\n要比兩版的話：每邊大約 ${own ? num(need(set.p / 100, set.q / 100)) : '＿＿'} 人。湊不到，就改成一個一個看人用\n看到什麼就停：到＿月＿日，＿＿還沒有＿＿，就不做了\n三個月後誰回來看：＿＿`;
  const form = () => {
    const step = (k, label) => `<div class="stp"><span>${label}</span><div><button type="button" data-step="${k}|-1" aria-label="少一個"${can(k, -1) ? '' : ' disabled'}>−</button><output><b>${set[k]}</b> 人</output><button type="button" data-step="${k}|1" aria-label="多一個"${can(k, 1) ? '' : ' disabled'}>＋</button></div></div>`;
    $('simForm').innerHTML = `${step('p', '現在沒來的')}${step('q', '希望變成')}
      <div class="rad"><p>兩邊各找幾個人？</p><div style="--n:5">${SIZES.map((n) => `<button type="button" data-n="${n}" aria-pressed="${set.n === n}">${num(n)}</button>`).join('')}</div></div>
      <div class="rad"><p>什麼時候看結果？</p><div style="--n:2"><button type="button" data-looks="1" aria-pressed="${set.looks === 1}">最後看一次</button><button type="button" data-looks="20" aria-pressed="${set.looks === 20}">每天看，有差就停</button></div></div>`;
  };
  const drawSim = () => {
    if (!res) { $('simRes').innerHTML = `<h3>先猜</h3><p class="ask">兩版真的有差，從 ${set.p} 人變成 ${set.q} 人。同樣的試驗做 100 次，看得出來的有幾次？</p><p class="ask__n">猜好了，再按「做 100 次看看」。</p>`; return; }
    const hit = res.real.filter((x) => x > 0).length, rev = res.real.filter((x) => x < 0).length, bad = res.same.filter(Boolean).length, want = need(set.p / 100, set.q / 100), few = set.n < want;
    const cel = (xs, c) => `<div class="cel" aria-hidden="true">${xs.map((x) => `<i${x ? ` class="${x > 0 ? c : 'no'}"` : ''}></i>`).join('')}</div>`;
    const say = set.looks > 1 ? `每天看、有差就停，「看得出來」變多了，那不是看得更準，是更容易喊「有差」：兩版一樣的，也有 ${bad} 次被當成有差${rev ? `；真的有差的，還有 ${rev} 次看反` : ''}。同樣的人數，只在最後看一次，大約是 5 次，或更少。` : hit < 50 ? `真的有用，卻有 ${100 - hit - rev} 次看不出來${rev ? `，還有 ${rev} 次看反了，以為變糟` : ''}。這時候說「沒有用」，會冤枉它。` : few ? `看得出來的比較多了，還是有 ${100 - hit - rev} 次會漏掉。` : `人夠多了。兩版一樣的時候，還是有 ${bad} 次看走眼：這種算法，本來就留了大約 5% 給運氣。`;
    $('simRes').innerHTML = `<h3>同樣的試驗，做了 100 次</h3><div class="w2"><section><h4>兩版真的有差<b>${hit} 次</b>看得出來</h4>${cel(res.real, 'h')}</section><section><h4>兩版其實一樣<b>${bad} 次</b>看成有差</h4>${cel(res.same, 'no')}</section></div>
      <p class="say">${say}</p><p class="ask__n">想要八成的機會看得出來，每邊大約要 ${num(want)} 人。兩邊一樣多、最後只看一次，才這樣算。</p>
      ${few ? '<p class="ask__n"><b>湊不到這麼多人，還有四條路：</b></p><ul class="w4"><li>挑大一點的改動，差別大，人就不用多。</li><li>換一個更常發生的數字。先拿舊資料看，它是不是真的跟「有沒有來」一起變。</li><li>多收幾個星期，中間不看輸贏。</li><li>換一個問題：找五個人，一個一個看他收到信以後怎麼做。看得出卡在哪裡，看不出少了多少。</li></ul>' : ''}
      <div class="cpy"><button type="button" id="simCp">複製「下一個功能的一頁判斷」</button><details><summary>先看會複製什麼</summary><pre tabindex="0">${esc(page())}</pre></details></div>`;
  };
  form(); drawSim();

  const gaps = [];
  const drawCls = () => {
    if (!gaps.length) { $('clsR').innerHTML = '<p class="cls__q">先猜：分十次，會有幾次差到 3 個以上？</p>'; return; }
    const [a, b] = gaps.at(-1), sum = (x) => x.filter(Boolean).length, d = Math.abs(sum(a) - sum(b)), far = gaps.filter(([x, y]) => Math.abs(sum(x) - sum(y)) >= 3).length, N = gaps.length;
    const side = (t, x) => `<p><b>${t}</b><span aria-hidden="true">${x.map((v) => `<i${v ? ' class="y"' : ''}></i>`).join('')}</span><em>${sum(x)} 個報名</em></p>`;
    $('clsR').innerHTML = `${side('甲邊', a)}${side('乙邊', b)}<p class="cls__s">這一次差 <b>${d}</b> 個。分了 ${N} 次，有 <b>${far}</b> 次差到 3 個以上。</p>${N >= 5 ? '<p class="cls__e">頁面一樣，也會差到 3 個以上：一直按下去，大約每十次有三次。所以全班只有 30 人的時候，新版多 3 個，還不能說它比較好。</p>' : ''}`;
    $('clsGo').textContent = '再分一次';
  };
  drawCls();

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button'), d = b && b.dataset;
    if (!d) return;
    if (d.try) { go(d.try); ga({ item: now }); }
    else if (d.guess) { seen.set(now, d.guess); draw(true); $('say').focus({ preventScroll: true }); ga({ item: now, guess: T.find((x) => x.id === now).win === d.guess ? 'right' : 'wrong' }); }
    else if (d.next === 'end') document.querySelector('.brw').scrollIntoView();
    else if (d.next) { go(d.next); document.querySelector('[data-guess]').focus({ preventScroll: true }); }
    else if (d.step || d.n || d.looks) {
      if (d.step) { const [k, by] = d.step.split('|'); if (can(k, +by)) set[k] += +by; own = true; }
      if (d.n) set.n = +d.n; if (d.looks) set.looks = +d.looks;
      res = null; form(); drawSim();
      const x = document.querySelector(d.step ? `[data-step="${d.step}"]` : d.n ? `[data-n="${d.n}"]` : `[data-looks="${d.looks}"]`); if (x) x.focus({ preventScroll: true });
    } else if (b.id === 'simGo') { res = hundred(Date.now(), { p: set.p / 100, q: set.q / 100, n: set.n, looks: set.looks }); drawSim(); if (matchMedia('(max-width: 960px)').matches) $('simRes').scrollIntoView(); ga({ item: 'sim' }); }
    else if (b.id === 'clsGo') { gaps.push(klass(rng(Date.now() + gaps.length * 7919))); drawCls(); if (gaps.length === 1) ga({ item: 'class' }); }
    else if (b.id === 'simCp') { let ok = true; try { await navigator.clipboard.writeText(page()); } catch { ok = false; } b.textContent = ok ? '已複製' : '這裡複製不了，請打開下面的文字自己選'; ga({ item: 'page_copy' }); }
  });
};
if (typeof document !== 'undefined') start();
