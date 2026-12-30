// 〈版本控制與自動測試：GitHub 實作〉的小模擬。規則和頁面上的 signup.py、test_signup.py 一樣，
// 印出來的字和 Python 真的跑出來的最後一行一字不差（八種組合都對過，見 tests/first-pr.test.mjs）。
export const run = (test, limit, op) => {
  const canJoin = (count) => (op === '<=' ? count <= limit : count < limit);
  if (!canJoin(test - 1)) return { ok: false, line: `AssertionError: 第 ${test} 人報不到` };
  if (canJoin(test)) return { ok: false, line: `AssertionError: 第 ${test + 1} 人也進來了` };
  return { ok: true, line: '兩題都對' };
};

const WHY = {
  '30|30|<': '現在是收 30 人的版本，兩題都對。任務還沒開始：把它變成收 40 人。',
  '30|30|<=': '已經有 30 個人了，30「小於等於」30，程式就放行。第 31 個人跑進來了。',
  '30|40|<': '名額先改了，考題還在問 30 人的事。第 31 人進得來，在舊考題眼裡就是錯。',
  '30|40|<=': '考題還在問 30 人的事，程式已經收到 40 人以上。先讓考題問對問題。',
  '40|30|<': '等一下你在 GitHub 上看到的第一個紅叉，就是這一個。考題要收 40 人，程式還停在 30 人。下一步改哪裡？',
  '40|30|<=': '考題要第 40 人報得到，程式只收到第 31 人。',
  '40|40|<': '修好了：第 40 人報得到，第 41 人進不來。想再壞一次的話，把符號換成「小於等於」。',
  '40|40|<=': '只多一個等號，第 41 個人就跑進來了。40「小於等於」40，程式會放行。',
};

if (typeof document !== 'undefined') document.querySelectorAll('[data-fp-sim]').forEach((box) => {
  const now = { test: '30', limit: '30', op: '<' }, out = box.querySelector('[data-out]'), text = (k, v) => box.querySelectorAll(`[data-${k}]`).forEach((e) => { e.textContent = v; });
  const show = () => {
    const r = run(+now.test, +now.limit, now.op);
    box.querySelectorAll('[data-set]').forEach((b) => { const [k, v] = b.dataset.set.split(':'); b.setAttribute('aria-pressed', String(now[k] === v)); });
    text('limit', now.limit); text('op', now.op); text('t0', now.test - 1); text('t1', now.test); text('t2', +now.test + 1);
    out.classList.toggle('is-ok', r.ok); out.classList.toggle('is-bad', !r.ok);
    out.querySelector('b').textContent = r.ok ? '綠勾' : '紅叉'; out.querySelector('code').textContent = r.line; out.querySelector('span').textContent = WHY[`${now.test}|${now.limit}|${now.op}`];
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-set]'); if (!b) return; const [k, v] = b.dataset.set.split(':'); now[k] = v; show(); });
  box.classList.add('is-on'); show();
});

// 「把這一頁傳給自己」：手機打開分享選單，沒有的話就複製網址，直接連到要用電腦的那一段
if (typeof document !== 'undefined' && (navigator.share || navigator.clipboard?.writeText)) document.querySelectorAll('[data-fp-share]').forEach((btn) => {
  const said = btn.querySelector('span'), idle = said.textContent; btn.hidden = false;
  btn.addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}#steps`;
    try { if (navigator.share) { await navigator.share({ title: document.title, url }); return; } await navigator.clipboard.writeText(url); said.textContent = '網址複製好了，貼給自己'; } catch (e) { if (e.name === 'AbortError') return; said.textContent = '沒有成功，請用瀏覽器的分享'; }
    setTimeout(() => { said.textContent = idle; }, 4000);
  });
});
