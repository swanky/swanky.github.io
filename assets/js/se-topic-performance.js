// 主題頁「效能與容量」：上半部讓同一批 100 個人進來報名，只換一個條件，看等多久、時間花在哪一站；練習是「開放那一分鐘，要開幾個窗口」。
// 隊伍真的一個一個排出來：run() 照先後把人交給最早空出來的窗口。tests/se-topic-performance.test.mjs 核對頁面上的數字，也換三百批人確認結論不是碰巧。

/* 同一個號碼，永遠是同一批人 */
const rng = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/* gap 跟前一個人差多久（指數分布，平均 1）；f 快慢，0.5 到 1.5 倍；slow、next 給「五台裡有一台慢」用 */
export const crowd = (seed, n = 100) => {
  const r = rng(seed), q = rng(seed + 5000);
  return Array.from({ length: n }, () => ({ gap: -Math.log(1 - r()), f: 0.5 + r(), slow: Array.from({ length: 5 }, q), next: q() }));
};

/* 平常的樣子。rate 一秒來幾個人，desks 幾個窗口；在窗口裡：code 跑程式、ask 查資料、mail 寄信；窗口外面：net 路上、img 手機載圖。單位都是秒 */
export const NOW = { rate: 1.5, desks: 2, code: 0.1, ask: 0.6, mail: 0.5, net: 0.2, img: 1 };
/* 回傳每個人花在各站幾秒；sent＝一共送了幾次（有人重按就會比人多）。
   其他條件：big { at 第幾秒, hold 占多久, n 幾份 } 大報表，own 另外有一個窗口只給報表用；odds 一台慢的機率、stall 慢多久、hedge 等多久就問另一台；again 等幾秒就重按；max 前面排幾個人就先請他等 */
export const run = (people, o) => {
  let t = 0, sent = people.length;
  const jobs = people.map((p, i) => {
    t += p.gap / o.rate;
    const hit = o.odds && p.slow.some((x) => x < o.odds), late = !hit ? 0 : !o.hedge ? o.stall : o.hedge + (p.next < o.odds ? o.stall : 0);
    return { i, t, late, need: (o.code + o.ask + o.mail) * p.f + late };
  });
  if (o.big) for (let k = 0; k < o.big.n; k++) jobs.push({ i: -1, t: o.big.at, need: o.big.hold });
  jobs.sort((a, b) => a.t - b.t);
  const free = Array(o.desks).fill(0), own = [0], out = [], begun = [];
  for (let j; (j = jobs.shift());) {
    if (o.max && begun.filter((s) => s > j.t).length >= o.max) { out[j.i] = { away: true }; continue; }
    const lane = j.i < 0 && o.own ? own : free; let k = 0;
    for (let x = 1; x < lane.length; x++) if (lane[x] < lane[k]) k = x;
    const s = Math.max(j.t, lane[k]);
    lane[k] = s + j.need;
    if (o.max) begun.push(s);
    if (j.i < 0 || j.dup) continue;
    const f = people[j.i].f, seg = { net: o.net, wait: s - j.t, code: o.code * f, ask: o.ask * f + j.late, mail: o.mail * f, img: o.img };
    out[j.i] = { seg, all: Object.values(seg).reduce((x, y) => x + y, 0) };
    /* 等不及的人，每隔幾秒又送一次；前面那一次還在排，所以隊伍裡多一個 */
    if (o.again) for (let q = j.t + o.again; q < s; q += o.again) { let a = 0; while (a < jobs.length && jobs[a].t < q) a++; jobs.splice(a, 0, { ...j, t: q, dup: true }); sent += 1; }
  }
  return Object.assign(out, { sent });
};
/* 從快排到慢，排在 p 那個位置的人 */
export const rank = (out, p) => { const a = out.map((x, i) => ({ ...x, i })).filter((x) => !x.away).sort((x, y) => x.all - y.all); return a[Math.ceil(a.length * p) - 1]; };
/* 一分鐘最多接得住幾個人 */
export const cap = (o) => Math.round((o.desks * 60) / (o.code + o.ask + o.mail + (o.odds ? (1 - (1 - o.odds) ** 5) * (o.hedge || o.stall) : 0)));

/* ── 十件事：a 原本，b 改了以後 ── */
export const SEED = 36;
const busy = { ...NOW, rate: NOW.rate * 1.3 }, five = { ...NOW, odds: 0.01, stall: 3 }, big = { ...NOW, big: { at: 20, hold: 20, n: 2 } };
export const CASES = {
  crowd: { a: NOW, b: { ...NOW, rate: NOW.rate / 2 } },
  wrong: { a: NOW, b: { ...NOW, code: NOW.code / 2 } },
  batch: { a: NOW, b: { ...NOW, ask: 0.05 } },
  later: { a: NOW, b: { ...NOW, mail: 0 } },
  img: { a: NOW, b: { ...NOW, img: 0.3 } },
  desk: { a: NOW, b: { ...NOW, desks: 3 } },
  report: { a: { ...big, desks: 3 }, b: { ...big, own: true } }, // 兩邊都是三個窗口，只差有沒有分開
  slowest: { a: five, b: { ...five, hedge: 0.9 } },
  again: { a: { ...busy, again: 5 }, b: busy },
  shed: { a: busy, b: { ...busy, max: 4 } },
};

/* ── 練習：n 個人在 min 分鐘裡進來，每個人占窗口 hold 秒。從「平均剛好」的窗口數開始，各多開幾個，看第 95% 的人排多久（wait）、隊伍最長的時候有幾個人（line）。每一種都排 41 批人，取中間那一批 ── */
export const plan = ({ n, min, hold }, times = 41) => {
  const avg = (n / min / 60) * hold, need = Math.max(1, Math.ceil(avg - 1e-9));
  const rows = Array.from({ length: 6 }, (_, k) => {
    const desks = need + k, o = { rate: n / min / 60, desks, code: hold, ask: 0, mail: 0, net: 0, img: 0 };
    const w = [], q = [];
    for (let s = 1; s <= times; s++) {
      const people = crowd(s, n), wait = run(people, o).map((x) => x.seg.wait);
      let t = 0, first = 0, line = 0; const begin = [];
      people.forEach((p, i) => { t += p.gap / o.rate; begin.push(t + wait[i]); while (first <= i && begin[first] <= t + 1e-9) first += 1; line = Math.max(line, i + 1 - first); });
      q.push(line); w.push(wait.sort((x, y) => x - y)[Math.ceil(n * 0.95) - 1]);
    }
    const mid = (a) => a.sort((x, y) => x - y)[(times - 1) / 2];
    return { desks, busy: avg / desks, wait: mid(w), line: mid(q) };
  });
  return { avg, need, rows };
};

/* ── 畫面 ── */
const SEG = { net: '路上', wait: '門口排隊', code: '跑程式', ask: '查資料庫', mail: '等別人家寄信', img: '手機載圖' }, KEYS = Object.keys(SEG);
const sec = (x) => (x < 9.95 ? x.toFixed(1) : String(Math.round(x)));

const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const ga = (item) => { if (window.gtag) window.gtag('event', 'se_topic_play', { topic: 'performance', item }); };
  const DATA = JSON.parse($('cases').textContent), box = { a: document.querySelector('[data-side="a"]'), b: document.querySelector('[data-side="b"]') };
  const STOP = all('.sgn b').map((x) => x.textContent), MORE = { 0.5: '由快到慢第 50 個', 0.95: '由快到慢第 95 個', 1: '沒有人等得更久' }, WHO = { 0.5: '中間的人', 0.95: '慢的人', 1: '最慢的人' };
  const NOTE = { reporta: () => '；中間 20 秒，有兩個窗口在跑報表', reportb: () => '；另外一個窗口只跑報表', againa: (n) => `；連重按的，一共送了 ${n} 次` };
  let now = DATA[0].id, see = 0.95, seed = SEED, one = -1;

  /* 一根是一個人，照先後排。下面淺藍是路上和手機，中間金色是在窗口裡，上面紅色是在門口排隊 */
  const sky = (out, top, on) => {
    const y = (v) => (v / top) * 132, step = [1, 2, 5, 10, 20, 50].find((s) => top / s <= 3.6) ?? 100;
    const bars = out.map((r, i) => {
      const x = i * 5 + 0.5;
      if (r.away) return `<path class="go0" d="M${x} 146l4-4m-4 0l4 4"/>`;
      let h = 146; return [[r.seg.net + r.seg.img, 'k0'], [r.seg.code + r.seg.ask + r.seg.mail, 'k2'], [r.seg.wait, 'k1']].map(([v, k]) => { const d = y(v); h -= d; return d > 0.2 ? `<rect class="${k}" x="${x}" y="${h.toFixed(1)}" width="4" height="${d.toFixed(1)}"/>` : ''; }).join('');
    }).join('');
    const lines = Array.from({ length: Math.floor(top / step) }, (_, k) => (k + 1) * step), r = out[on];
    return `<svg viewBox="0 0 500 150" aria-hidden="true">${lines.map((v) => `<path class="ln" d="M0 ${146 - y(v)}h500"/>`).join('')}${bars}${r && !r.away ? `<path class="me" d="M${on * 5 - 3.5} ${Math.max(1, 146 - y(r.all) - 12)}h12l-6 9z"/><rect class="me2" x="${on * 5 - 0.5}" y="${146 - y(r.all)}" width="6" height="${y(r.all)}"/>` : ''}</svg>${lines.map((v) => `<i style="bottom:${(((y(v) + 4) / 150) * 100).toFixed(1)}%">${v} 秒</i>`).join('')}`;
  };
  const fall = (r, wide) => {
    let x = 0; const long = KEYS.reduce((m, k) => (r.seg[k] > r.seg[m] ? k : m));
    return { long, html: KEYS.map((k) => { const v = r.seg[k], none = v < 0.005, li = `<li class="${k === long ? 'mx' : ''}"><span>${SEG[k]}</span><i>${none ? '' : `<b class="${k === 'wait' ? 'k1' : k === 'net' || k === 'img' ? 'k0' : 'k2'}" style="margin-left:${((x / wide) * 100).toFixed(2)}%;width:${((v / wide) * 100).toFixed(2)}%"></b>`}</i><em>${none ? 0 : v < 9.995 ? v.toFixed(2) : v.toFixed(1)}</em></li>`; x += v; return li; }).join('') };
  };
  const draw = () => {
    const c = DATA.find((x) => x.id === now), out = {}, who = {};
    for (const s of ['a', 'b']) { out[s] = run(crowd(seed), CASES[now][s]); who[s] = one < 0 ? rank(out[s], see) : { ...out[s][one], i: one }; }
    const top = Math.max(...['a', 'b'].flatMap((s) => out[s].map((x) => x.all || 0))), wide = Math.max(who.a.all || 0, who.b.all || 0);
    for (const s of ['a', 'b']) {
      const el = box[s], o = CASES[now][s], away = out[s].filter((x) => x.away).length, r = who[s];
      el.querySelector('[data-h]').textContent = c[s].t;
      el.querySelector('.duo__n').innerHTML = r.away ? '<span>這個人先被請走<small>請他一分鐘後再來</small></span>' : `<b>${sec(r.all)}</b><span>秒看到畫面<small>${one >= 0 ? `第 ${one + 1} 個來的人` : away ? `只算進得來的 ${100 - away} 人` : MORE[see]}</small></span>`;
      el.querySelector('.sky').innerHTML = sky(out[s], top, r.i);
      const f = r.away ? null : fall(r, wide);
      el.querySelector('.wf__h').textContent = f ? (one >= 0 ? `第 ${r.i + 1} 個來的人，時間花在哪一站` : `這邊「${WHO[see]}」是第 ${r.i + 1} 個來的，他的時間花在哪一站`) : '';
      el.querySelector('.wf').innerHTML = f ? f.html : '';
      el.querySelector('.wf__e').innerHTML = f ? `<span>最長的一段是<b>${SEG[f.long]}</b>，占 ${Math.round((r.seg[f.long] / r.all) * 100)}%</span>${s === 'a' ? `<span>要改的在<button type="button" data-stn="${c.to}" data-go>${STOP[c.to]} ↓</button></span>` : ''}` : '進得來的人，隊伍比較短。';
      el.querySelector('.load').textContent = `一分鐘來 ${Math.round(o.rate * 60)} 人，接得住 ${cap(o)} 人${away ? `；有 ${away} 個先請他等` : ''}${(NOTE[now + s] || (() => ''))(out[s].sent)}`;
    }
    all('[data-try]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.try === now));
    all('[data-see]').forEach((b) => b.setAttribute('aria-pressed', one < 0 && +b.dataset.see === see));
    $('say').innerHTML = `<span class="vh">${esc(c.a.t)}，${sec(who.a.all || 0)} 秒；${esc(c.b.t)}，${sec(who.b.all || 0)} 秒。</span>${esc(c.say)}`; $('cost').textContent = `代價：${c.cost}`;
    $('diff').querySelector('div').innerHTML = `<section><h4>${c.how}</h4><pre tabindex="0">${esc(c.code)}</pre></section><section><h4>${c.rt}</h4><p>${esc(c.real)}</p><p class="duo__r">${c.src.map((x) => `<a href="${x.u}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join('')}</p></section>`;
  };
  draw();
  /* 點一根，看同一個人在兩邊各等多久 */
  all('.sky').forEach((el) => el.addEventListener('click', (e) => { const r = el.firstElementChild.getBoundingClientRect(); one = Math.min(99, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 100))); draw(); }));

  /* 大圖：點路牌，只看那一站 */
  const road = document.querySelector('.road');
  const stand = (s) => { road.dataset.on = s; all('[data-stn]', road).forEach((b) => b.setAttribute('aria-pressed', b.dataset.stn === s)); all('.lane', road).forEach((l) => l.classList.toggle('none', !!s && !l.querySelector(`[data-at="${s}"] .it`))); };

  /* 練習：要開幾個窗口 */
  const set = { n: 300, min: 3, hold: 1.2 }; let mine = 2, res = null;
  const table = () => {
    const { need, rows } = res ?? plan(set), i = rows.findIndex((r) => r.desks === mine), r = rows[i], less = rows[i - 1];
    return `容量估算，和慢的那一筆（換成你們自己的數字）

一、接得住幾個人
1. 會來多少人：${set.n} 人，擠在 ${set.min} 分鐘裡，平均一分鐘 ${Math.round(set.n / set.min)} 人
2. 一個人占窗口多久：${set.hold} 秒（從紀錄裡查，不要用猜的）
3. 平均剛好要幾個窗口：${Math.round(set.n / set.min)} × ${set.hold} ÷ 60，無條件進位是 ${need} 個
4. 我開幾個：${mine} 個，窗口有 ${Math.round(r.busy * 100)}% 的時間在忙，第 95% 的人排 ${sec(r.wait)} 秒
5. 壞掉一台機器會怎樣：一台有 ＿＿ 個窗口，會剩 ＿＿ 個。光是少一個，${less ? `第 95% 的人就要排 ${sec(less.wait)} 秒` : mine > 1 ? '連平均都不夠，隊伍只會越來越長' : '就整個停掉'}
6. 一分鐘超過 ＿＿ 人，就先請後面的人等，畫面寫：＿＿

二、挑一筆特別慢的，和一筆平常的，時間花在哪一站
            平常的    慢的
路上        ＿＿秒    ＿＿秒
門口排隊    ＿＿秒    ＿＿秒
跑程式      ＿＿秒    ＿＿秒
查資料庫    ＿＿秒    ＿＿秒
等別人家    ＿＿秒    ＿＿秒
手機上      ＿＿秒    ＿＿秒
差最多的那一站：＿＿，先改它
改完用同樣的方法再量一次：＿＿ 秒`;
  };
  const verdict = () => {
    const i = res.rows.findIndex((r) => r.desks === mine), r = res.rows[i], less = res.rows[i - 1], next = res.rows[i + 1];
    if (r.busy > 0.97) return `平均剛好，就是不夠。人不會一個接一個整齊地來，窗口空著的那幾秒追不回來，隊伍只會越排越長。多開一個，就從 ${sec(r.wait)} 秒變成 ${sec(next.wait)} 秒。`;
    if (r.wait >= 1) return `窗口有 ${Math.round((1 - r.busy) * 100)}% 的時間空著，還是有人要排 ${sec(r.wait)} 秒。${next ? `再開一個，剩 ${sec(next.wait)} 秒。` : ''}`;
    if (less && less.wait < 1) return `夠了，而且少開一個也還行：只排 ${sec(less.wait)} 秒。可是會壞的是一整台機器，它的窗口會一起不見：一台有幾個，就往上看少掉幾個的那一排。`;
    return `夠了。可是少一個窗口，${less ? `就變成上面那一排，要排 ${sec(less.wait)} 秒` : mine > 1 ? '連平均都不夠，隊伍只會越來越長' : '就整個停掉了'}。壞的是一整台機器時，會一次少好幾個，先算好會剩幾個。`;
  };
  const drawPlan = () => {
    const avg = (set.n / set.min / 60) * set.hold, need = Math.max(1, Math.ceil(avg - 1e-9));
    all('[data-set]').forEach((b) => { const [k, v] = b.dataset.set.split(':'); b.setAttribute('aria-pressed', set[k] === +v); });
    $('deskNow').textContent = mine; $('deskLess').disabled = mine <= need; $('deskMore').disabled = mine >= need + 5;
    $('planAvg').textContent = `一分鐘 ${Math.round(set.n / set.min)} 人，平均剛好要 ${need} 個窗口`;
    const q = res && res.rows.find((r) => r.desks === mine);
    $('planQ').innerHTML = q ? `<p>隊伍最長的那一刻，<b>${q.line ? `${q.line} 個人在排` : '沒有人在排'}</b></p><div aria-hidden="true">${'<i></i>'.repeat(mine)}${'<b></b>'.repeat(q.line)}</div>` : '';
    if (!res) { $('planRes').innerHTML = `<h3>先猜</h3><p class="ask">平均剛好要 ${need} 個窗口。真的只開 ${need} 個，慢的那些人要排多久？</p><p class="ask__n">猜好以後，讓他們進來。</p>`; return; }
    const top = Math.max(1, res.rows[0].wait);
    $('planRes').innerHTML = `<h3>第 95% 的人，排隊幾秒</h3><ul class="bill">${res.rows.map((r) => `<li class="${r.wait < 1 ? 'on' : ''}${r.desks === mine ? ' my' : ''}"><p>${r.desks} 個窗口<small>${r.desks === mine ? '我開的，' : ''}忙 ${Math.round(r.busy * 100)}%</small></p><i style="width:${Math.max(0.6, (r.wait / top) * 100).toFixed(1)}%"></i><span>${r.wait < 0.05 ? '不用排' : `${sec(r.wait)} 秒`}</span></li>`).join('')}</ul>
      <p class="say">${verdict()}</p><div class="cp"><button type="button" id="planCp">複製「容量估算，和慢的那一筆」</button><details><summary>先看會複製什麼</summary><pre tabindex="0">${esc(table())}</pre></details></div>`;
  };
  drawPlan();

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button'), d = b && b.dataset;
    if (!d) return;
    if (d.try) { now = d.try; one = -1; draw(); ga(now); }
    else if (d.see) { see = +d.see; one = -1; draw(); }
    else if (b.id === 'mob') { seed += 1; one = -1; draw(); ga('another_crowd'); }
    else if (d.stn) { stand('go' in d || road.dataset.on !== d.stn ? d.stn : ''); if ('go' in d) { road.scrollIntoView(); ga('station'); } }
    else if (d.set) { const [k, v] = d.set.split(':'); set[k] = +v; mine = Math.max(1, Math.ceil((set.n / set.min / 60) * set.hold - 1e-9)); res = null; drawPlan(); }
    else if (b.id === 'deskLess' || b.id === 'deskMore') { mine += b.id === 'deskMore' ? 1 : -1; drawPlan(); }
    else if (b.id === 'planGo') { res = plan(set); drawPlan(); if (matchMedia('(max-width: 960px)').matches) $('planRes').scrollIntoView(); ga('plan'); }
    else if (b.id === 'planCp') { let ok = true; try { await navigator.clipboard.writeText(table()); } catch { ok = false; } b.textContent = ok ? '已複製' : '這裡複製不了，請打開下面的文字自己選'; ga('plan_copy'); }
  });
};
if (typeof document !== 'undefined') start();
