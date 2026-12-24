/* 「超級智慧時代的軟體工程」（/education/software-engineering/superintelligence/）總覽頁和八課共用的互動。
   文字都在 HTML 裡，這裡只做：切換、算數字、小測驗、複製、一次一份的練習。案子的數據在 _data/after_ai/case.json，頁面把用得到的那一段放進 #aaData。
   calc 是純計算，tests/after-ai.test.mjs 會拿它核對頁面和教材裡寫出來的數字；改規則前先跑測試。
   parts 的名稱就是那一塊的 id，頁面上沒有那一塊就不執行。 */

const round = (n) => Math.round(n * 10) / 10;
const clock = (m) => `${8 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

export const calc = {
  clock,
  /* 三個道理裡的算式 */
  speedup(p) { return Math.round(100 / (1 - p)) / 100; },
  wait(wip, rate) { return round(wip / rate); },
  combos(n) { return 2 ** n; },
  harm(rate, see, stop) { return rate * (see + stop); },
  /* 第 1 題：on＝打開了哪幾件事。提醒讓忘記的人出現；候補只有在有人提早說不能來時才補得上 */
  gap(m, on) { return m.gap - (on.has('remind') ? m.forgot : 0) - (on.has('remind') && on.has('wait') ? m.moved : 0); },
  /* 第 2 題：x＝寫程式快幾倍，0 是不花時間；meet＝等開會縮成 1 天 */
  days(list, x = 1, meet = false) {
    const each = list.map((d, i) => (d.side === 'code' ? (x ? d.d / x : 0) : meet && i === 0 ? 1 : d.d));
    return { each, sum: round(each.reduce((a, b) => a + b, 0)), wait: round(each.reduce((a, b, i) => a + (list[i].wait ? b : 0), 0)) };
  },
  /* 第 3 題：回傳拿了哪幾張、走得到第幾步（從 0 起算） */
  pick(m, how) {
    const cards = [...m.cards].sort((a, b) => a.p - b.p);
    const got = how === 'list' ? cards.slice(0, m.take) : m.steps.map((_, s) => cards.find((c) => c.s === s));
    const has = m.steps.map((_, s) => got.some((c) => c.s === s)), stop = has.indexOf(false);
    return { got: got.map((c) => c.p).sort((a, b) => a - b), at: stop < 0 ? m.steps.length - 1 : stop - 1 };
  },
  /* 第 5 題：safe＝哪幾件加了保險（清單裡的序號） */
  lane(h, how, safe) { const back = h.back || safe; return how === 'ask' ? 'ask' : how === 'free' ? 'do' : !back ? 'ask' : h.out ? 'tell' : 'do'; },
  hands(list, how, safe = new Set()) {
    const n = { do: 0, tell: 0, ask: 0 }, at = list.map((h, i) => { const l = calc.lane(h, how, safe.has(i)); n[l] += h.n; return l; });
    return { at, n, blind: list.filter((h, i) => !h.back && !safe.has(i) && at[i] !== 'ask').length };
  },
  /* 第 6 題：挑了哪幾樣，哪幾件事有了證據 */
  proof(m, picks) { return m.claims.filter((c) => m.items.some((x) => picks.has(x.id) && x.ok.includes(c.id))).map((c) => c.id); },
  /* 第 7 題：第幾分鐘看到、第幾分鐘停下來、寄出幾封 */
  sent(m, alarm, button) {
    const see = alarm ? m.alarm.on : m.alarm.off, stop = see + (button ? m.button.on : m.button.off);
    return { see, stop, sent: Math.min(m.total, stop * m.rate) };
  },
  /* 練習：ok＝該不該放行，v＝你的決定 */
  score(ans) { return { right: ans.filter((a) => a.ok === a.v).length, let: ans.filter((a) => !a.ok && a.v).length, held: ans.filter((a) => a.ok && !a.v).length }; },
};

const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const c = JSON.parse($('aaData').textContent), here = document.querySelector('main.aa').dataset.q || 'map';
  const put = (id, t) => { $(id).textContent = t; }, big = (id, t) => { $(id).querySelector('b').textContent = t; };
  /* 記下哪一題有人動手，事件名稱和八張主題全貌圖相同；同一題只記第一次 */
  const ga = (name, item, more) => { if (window.gtag) window.gtag('event', name, { topic: 'after_ai', item, ...more }); }, used = new Set();
  const play = (e) => { const b = e.target.closest('.aa :is(.seg button, #wlB, #pfB, .ck, .im__r, .ev, .dk summary, .tg, input[type="range"])'); if (b && !used.has(here)) { used.add(here); ga('se_topic_play', here); } };
  document.addEventListener('click', play); document.addEventListener('change', play);
  /* 分段按鈕：按下去的那一顆亮起來 */
  const seg = (attr, fn) => all(`[data-${attr}]`).forEach((b) => b.addEventListener('click', () => {
    all('button', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x === b)); fn(b.dataset[attr]);
  }));
  /* 拉桿：動一下就重算一次，一開始也先算一次 */
  const drag = (ids, fn) => { const run = () => fn(...ids.map((id) => +$(id).value)); ids.forEach((id) => $(id).addEventListener('input', run)); run(); };

  const parts = {
    /* 全貌圖：寫程式這一段換成誰 */
    mp() {
      seg('mode', (id) => {
        const m = c.modes.find((x) => x.id === id), d = calc.days(c.days, m.x), i = c.days.findIndex((x) => x.side === 'code');
        $('mp').dataset.m = id; $('day').querySelector('.code').style.setProperty('--d', d.each[i]);
        put('mdS', m.say); put('bdS', m.x ? `寫程式 ${round(d.each[i])} 天` : '寫程式不用等'); $('belt').querySelector('b').textContent = id === 'self' ? '自己寫' : '交給 AI';
      });
    },
    /* 總覽的第一個道理：寫程式占幾成，最多快幾倍 */
    amd() { drag(['amR'], (p) => { put('amP', `${p}%`); put('amX', calc.speedup(p / 100)); put('amD', `20 天的事，還要 ${round(20 * (1 - p / 100))} 天`); $('amd').style.setProperty('--p', p); }); },

    /* 第 2 課的 Little 定律 */
    lt() {
      const cells = all('#ltQ i');
      drag(['ltw', 'ltr'], (w, r) => {
        const t = calc.wait(w, r), eq = w % r && t * r !== w ? '約' : '＝';
        put('ltW', w); put('ltR', r); $('ltQ').style.setProperty('--r', r); cells.forEach((x, i) => x.classList.toggle('off', i >= w));
        put('ltF', `${w} ÷ ${r} ${eq} ${t}`); put('ltS', `平均一件要 ${t} 週才做完`);
      });
    },
    /* 第 4 課：多一個條件，情況多一倍 */
    cmb() {
      drag(['cmbR'], (n) => {
        const s = calc.combos(n).toLocaleString('en-US'), b = $('cmbB').style;
        put('cmbN', n); put('cmbS', s); put('cmbF', n > 1 ? `${Array(n).fill(2).join(' × ')} ＝ ${s}` : '是，或不是'); b.setProperty('--x', 2 ** Math.ceil(n / 2)); b.setProperty('--y', 2 ** Math.floor(n / 2)); $('cmbH').classList.toggle('off', n > 9);
      });
    },
    /* 第 6 課的手電筒：光從左下走到右上，蟲在 (392, 72)，畫面是 480 × 270 */
    tor() {
      const box = $('tor'), say = $('torS');
      drag(['torR'], (v) => {
        const x = 8 + v * .84, y = 62 - v * .4, got = Math.hypot(x * 4.8 - 392, y * 2.7 - 72) < 74;
        box.style.setProperty('--x', `${x}%`); box.style.setProperty('--y', `${y}%`); const t = got ? say.dataset.b : say.dataset.a; if (say.textContent !== t) say.textContent = t;
      });
    },

    /* 第 1 題 */
    im() {
      const im = all('[data-im]'), seats = document.querySelector('.im__o .seats');
      const impact = () => {
        const on = new Set(im.filter((x) => x.checked).map((x) => x.dataset.im)), n = calc.gap(c.impact, on), key = ['remind', 'wait'].filter((k) => on.has(k)).join(',');
        im.forEach((x) => x.closest('.im__r').classList.toggle('on', x.checked));
        all('[data-n]', seats).forEach((g) => g.classList.toggle('no', +g.dataset.n < n));
        big('imN', n); $('imN').classList.toggle('good', n <= c.impact.target); $('im').classList.toggle('good', n <= c.impact.target);
        put('imS', c.impact.say[key] + (on.has('auto') ? c.impact.auto : ''));
      };
      im.forEach((x) => x.addEventListener('change', impact)); impact();
    },
    /* 第 2 題 */
    dy() {
      $('wlB').addEventListener('click', (e) => {
        const b = e.currentTarget, on = $('wl').classList.toggle('code'); b.setAttribute('aria-pressed', on); b.textContent = on ? b.dataset.b : b.dataset.a; put('wlS', on ? $('wlS').dataset.b : $('wlS').dataset.a);
      });
      let x = 1;
      const dayBox = $('dy'), full = calc.days(c.days);
      const days = () => {
        const meet = $('dyM').checked, r = calc.days(c.days, x, meet);
        all('li', dayBox).forEach((li, i) => { li.style.setProperty('--d', r.each[i]); li.querySelector('b').textContent = round(r.each[i]); li.classList.toggle('zero', r.each[i] < .5); });
        dayBox.style.setProperty('--rest', full.sum - r.sum); big('dyN', r.sum);
        const less = round(full.sum - r.sum);
        put('dyS', x === 1 && !meet ? `${full.sum} 天裡有 ${full.wait} 天在等（斜線的部分），真正動手的只有 ${full.sum - full.wait} 天。`
          : x === 1 ? `程式寫得一樣慢，只是早一點開會，就少了 ${less} 天。`
            : !meet ? `${x ? `寫程式快了 ${x} 倍` : '寫程式完全不花時間'}，整件事只少 ${less} 天。`
              : `兩件一起做，少了 ${less} 天，其中 4 天來自早一點開會。`);
      };
      seg('x', (v) => { x = +v; days(); }); $('dyM').addEventListener('change', days);
    },
    /* 第 3 題 */
    sm() {
      seg('pick', (how) => {
        const r = calc.pick(c.story, how), box = $('sm');
        box.style.setProperty('--at', r.at); box.classList.toggle('cut', r.at < c.story.steps.length - 1);
        all('li[data-p]', box).forEach((li) => li.classList.toggle('on', r.got.includes(+li.dataset.p)));
        all('li[data-s]', box).forEach((li) => { li.classList.toggle('gone', +li.dataset.s > r.at); li.classList.toggle('stop', +li.dataset.s === r.at + 1); });
        put('smS', c.story.say[how]);
      });
    },
    /* 第 4 題 */
    dt() { seg('fill', (v) => { $('dt').dataset.fill = v; put('dtS', $('dtS').dataset[v]); }); },
    /* 第 5 題 */
    ln() {
      let how = 'risk';
      const box5 = $('ln'), items = all('[data-h]', box5), safes = all('[data-safe]');
      const hands = () => {
        const safe = new Set(safes.filter((s) => s.checked).map((s) => +s.dataset.safe)), r = calc.hands(c.hands, how, safe);
        items.sort((a, b) => a.dataset.h - b.dataset.h).forEach((li) => {
          const i = +li.dataset.h, hard = !c.hands[i].back && !safe.has(i);
          box5.querySelector(`[data-lane="${r.at[i]}"]`).append(li); li.classList.toggle('hard', hard); li.classList.toggle('bad', hard && r.at[i] !== 'ask');
          const em = li.querySelector('em'); if (em) em.textContent = hard ? r.at[i] === 'ask' ? '收不回來' : '收不回來，沒有人看' : c.hands[i].then;
        });
        Object.keys(r.n).forEach((k) => { box5.querySelector(`[data-sum="${k}"]`).textContent = r.n[k]; });
        put('hdS', how === 'ask' ? `一天要按 ${r.n.ask} 次同意。問太多，人就不看了。`
          : how === 'free' ? `一次都不用按。可是收不回來的 ${r.blind} 件事，沒有人看過就做了。`
            : safe.size ? `一天只剩 ${r.n.ask} 次要問${r.n.ask === 1 ? '：傳簡訊給里民。寄出去就收不回來，所以先寄一封給自己看，再按同意' : ''}。` : `一天只問 ${r.n.ask} 次，另外 ${r.n.tell} 次做完說一聲。收不回來的事，都經過你點頭。`);
      };
      seg('hand', (v) => { how = v; hands(); }); safes.forEach((s) => s.addEventListener('change', hands));
    },
    /* 第 6 題 */
    pf() {
      const evs = all('[data-ev]'), best = ['cells', 'race', 'view'];
      const proof = (full3) => {
        const picks = new Set(evs.filter((e) => e.checked).map((e) => e.dataset.ev)), ok = calc.proof(c.proof, picks), miss = c.proof.claims.filter((k) => !ok.includes(k.id)); /* 第五件要請人試，AI 附不出來 */
        evs.forEach((e) => e.closest('.ev').classList.toggle('on', e.checked));
        all('[data-cl]').forEach((li) => li.classList.toggle('on', ok.includes(li.dataset.cl)));
        const more = c.proof.max - picks.size; $('pfM').classList.toggle('now', !miss.length);
        put('pfS', full3 ? '時間只夠看三樣。先放掉一樣，再換。' : !picks.size ? '24 條測試全過，五件事一件也還沒有證據。'
          : !miss.length ? '前四件有證據了，說明它照做了。再看一眼它改了哪些檔案，確定測試沒有被動過。最後一件它附不出來：請一位長輩自己報一次名，用得起來，再決定要不要上線。'
            : `${ok.length ? `${ok.length} 件有證據，還差 ${miss.length + 1} 件。` : '一件也還沒有證據。'}${more ? `還可以挑 ${more} 樣。` : '放掉一樣，換別的試試。'}`);
      };
      evs.forEach((e) => e.addEventListener('change', () => { const over = evs.filter((q) => q.checked).length > c.proof.max; if (over) e.checked = false; proof(over); }));
      $('pfB').addEventListener('click', () => { evs.forEach((e) => { e.checked = best.includes(e.dataset.ev); }); proof(); }); proof();
    },
    /* 第 7 題 */
    tl() {
      const tl = all('li', $('tl')), end = c.stop.total / c.stop.rate;
      const stop = () => {
        const a = $('tlA').checked, b = $('tlB').checked, r = calc.sent(c.stop, a, b);
        tl.forEach((li, i) => { li.classList.toggle('sent', i < r.stop); li.classList.toggle('alarm', i + 1 === r.see); li.classList.toggle('stop', i + 1 === r.stop); });
        big('tlN', r.sent); $('tlN').classList.toggle('num--bad', r.sent > 50 || !a || !b);
        const gone = clock(end);
        put('tlS', a && b ? `${clock(r.see)} 警報響，${clock(r.stop)} 停下來。${r.sent} 個人收到錯的日期，另外 ${c.stop.total - r.sent} 個人不會收到。`
          : a ? `${clock(r.see)} 就看到了。沒有停止鈕，要找人登入後台改設定，${clock(r.stop)} 才停。可是 ${gone} 就全部寄完了。`
            : b ? `有停止鈕，可是沒有人知道出事了。${clock(r.see)} 有人打電話來問，${gone} 早就全部寄完。`
              : `${gone} 全部寄完。${clock(r.see)} 有人打電話來問，才知道日期寫錯。`);
      };
      $('tlA').addEventListener('change', stop); $('tlB').addEventListener('change', stop); stop();
    },

    /* 小測驗：選了就看得到答案和理由，三題都做完記一次 */
    quiz() {
      const qs = all('#quiz li[data-a]'); let done = 0, right = 0;
      qs.forEach((li) => {
        const bs = all('button[data-o]', li), a = +li.dataset.a, w = li.querySelector('.quz__w');
        bs.forEach((b, i) => b.addEventListener('click', () => {
          const hit = i === a; done += 1; right += hit; li.classList.add('done'); bs.forEach((x) => { x.disabled = true; }); bs[a].classList.add('is-a'); if (!hit) b.classList.add('is-x');
          w.querySelector('b').textContent = hit ? '答對了' : `答案是「${bs[a].textContent}」`; w.focus({ preventScroll: true });
          if (done === qs.length) ga('se_topic_play', `${here}_quiz`, { right });
        }));
      });
    },

    /* 練習：一次一份 */
    trs() {
      const cards = all('#trs > li'), dots = all('.try__p li'), ans = Array(cards.length).fill(null), res = $('trr');
      const show = (k) => { cards.forEach((li, i) => li.classList.toggle('on', i === k)); dots.forEach((d, i) => d.classList.toggle('now', i === k)); res.hidden = k !== cards.length; };
      const paint = () => dots.forEach((d, i) => { d.classList.toggle('ok', !!ans[i] && ans[i].v === ans[i].ok); d.classList.toggle('miss', !!ans[i] && ans[i].v !== ans[i].ok); });
      const clear = (i) => { ans[i] = null; cards[i].classList.remove('done', 'hit', 'miss'); cards[i].querySelector('.trs__a h3').textContent = cards[i].dataset.ok === 'true' ? '可以放行' : '該退回'; };
      const finish = () => {
        const r = calc.score(ans.filter(Boolean)), missed = cards.filter((_, i) => ans[i] && ans[i].v !== ans[i].ok);
        put('trrH', `${cards.length} 份，判斷對 ${r.right} 份`); put('trrA', r.let); put('trrB', r.held);
        put('trrS', !missed.length ? '全對。下次開會，換你出題考同事。' : r.let > r.held ? '放得太快了，出事的時候收拾的是別人。先回去看這幾課：' : r.held > r.let ? '擋得太多了，累的是自己，後面就看不動了。先回去看這幾課：' : '先回去看這幾課：');
        $('trrL').replaceChildren(...missed.map((li) => { const l = document.createElement('li'), a = document.createElement('a'); a.href = li.querySelector('.trs__n a').href; a.textContent = li.dataset.t; l.append(a); return l; }));
        show(cards.length); res.focus({ preventScroll: true }); ga('se_topic_play', 'try', { right: r.right });
      };
      cards.forEach((li, i) => {
        all('[data-v]', li).forEach((b) => b.addEventListener('click', () => {
          const ok = li.dataset.ok === 'true', v = b.dataset.v === 'true', a = li.querySelector('.trs__a'); ans[i] = { ok, v };
          li.classList.add('done', ok === v ? 'hit' : 'miss'); a.querySelector('h3').textContent = `${ok === v ? '判斷對了' : '再想一下'}，這份${ok ? '可以放行' : '該退回'}`; paint(); a.focus({ preventScroll: true });
        }));
        li.querySelector('[data-next]').addEventListener('click', () => {
          const n = ans.findIndex((a, j) => !a && j > i), m = n < 0 ? ans.findIndex((a) => !a) : n;
          if (m < 0) finish(); else { show(m); cards[m].querySelector('[data-v]').focus({ preventScroll: true }); }
        });
      });
      $('trrX').addEventListener('click', () => { cards.forEach((_, i) => clear(i)); paint(); show(0); cards[0].querySelector('[data-v]').focus({ preventScroll: true }); });
      /* 從某一課點過來的（#try-q3），直接打開那一份 */
      const from = () => { const k = cards.findIndex((li) => `#${li.id}` === location.hash); show(k < 0 ? 0 : k); if (k >= 0) $('try').scrollIntoView(); };
      window.addEventListener('hashchange', () => { if (location.hash.startsWith('#try-')) from(); }); from();
    },
  };
  Object.entries(parts).forEach(([id, run]) => { if ($(id)) run(); });

  /* 複製 */
  all('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const s = b.querySelector('span'), old = s.dataset.t || (s.dataset.t = s.textContent), text = $(b.dataset.copy).textContent.trim() + '\n';
    let ok = true;
    try { await navigator.clipboard.writeText(text); } catch {
      const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); b.focus();
    }
    if (ok) ga('se_topic_copy', { brA: 'brief', brE: 'brief_blank' }[b.dataset.copy] || b.dataset.copy.slice(0, 2));
    s.textContent = ok ? '複製好了，貼到筆記裡用' : '這裡不能複製，請自己選取'; b.classList.toggle('done', ok);
    clearTimeout(b.t); b.t = setTimeout(() => { s.textContent = old; b.classList.remove('done'); }, 2600);
  }));
};
if (typeof document !== 'undefined') start();
