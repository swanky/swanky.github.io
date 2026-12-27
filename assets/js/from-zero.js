/* 「從零開始學軟體工程」裡可以動手的練習：
   入口頁那張報名頁真的可以按、第三幕找出 AI 多改了哪幾處、第四幕換一個符號看哪條測試變紅、第五幕把新版本一步一步送到訪客手上、第六幕找出答案寫錯的那條測試。
   文字和答案都寫在 HTML 裡，沒有 JavaScript 也讀得完；這裡只做點選、切換和計算。
   calc 是純計算，tests/from-zero.test.mjs 會拿它核對頁面上寫出來的數字；改規則前先跑測試。 */

export const calc = {
  /* 入口頁：按下送出。left＝還剩幾個，again＝這個信箱報過了沒 */
  send(left, again) { return again ? { left, say: 'again' } : left ? { left: left - 1, say: 'ok' } : { left: 0, say: 'full' }; },
  /* 第三幕：bad＝每一處是不是沒叫它改的，picked＝點了哪幾處 */
  diff(bad, picked) {
    const n = (f) => bad.filter((b, i) => f(b, picked.has(i))).length;
    return { all: n((b) => b), got: n((b, p) => b && p), miss: n((b, p) => b && !p), wrong: n((b, p) => !b && p) };
  },
  /* 第四幕：已經報名 n 人，還收不收。le＝小於等於，lt＝小於 */
  open(n, seats, op) { return op === 'le' ? n <= seats : n < seats; },
  /* 第五幕：做完第 step 步，四個地方各是不是新的 */
  fresh(step) { return [1, 2, 3, 4].map((k) => step >= k); },
  /* 第六幕：每一百個人走掉幾個 */
  rate(lost, base) { return Math.round((lost / base) * 100); },
};

const start = () => {
  const all = (s, r) => [...r.querySelectorAll(s)], used = new Set();
  /* 有人動手就記一次，事件名稱和八張主題全貌圖相同 */
  const ga = (item) => { if (window.gtag && !used.has(item)) { used.add(item); window.gtag('event', 'se_topic_play', { topic: 'from_zero', item }); } };
  /* 讓一整格可以點，也可以用鍵盤按 */
  const press = (el, fn) => {
    el.setAttribute('role', 'button'); el.tabIndex = 0; el.setAttribute('aria-pressed', 'false');
    el.addEventListener('click', fn);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  };
  const parts = {
    form(w) {
      const people = [['王小芸', 'yun@example.com'], ['陳大方', 'dafang@example.com'], ['林阿安', 'an@example.com'], ['吳小春', 'chun@example.com']];
      const q = (k) => w.querySelector(`[data-${k}]`), btn = q('send'), next = q('next'), msg = q('msg');
      let who = 0, left = 3, again = false;
      const say = (t, ok) => { msg.textContent = t; msg.className = `fz-mock__msg${t ? ` fz-mock__msg--${ok ? 'ok' : 'no'}` : ''}`; };
      const draw = () => {
        q('left').textContent = left; q('name').textContent = people[who][0]; q('mail').textContent = people[who][1];
        const full = !left && !again; btn.setAttribute('aria-disabled', full); btn.textContent = full ? '已額滿' : '送出報名';
        next.hidden = !again && !full; next.textContent = full ? '從頭再來一次' : '換下一個人報名';
        if (full) say('前面 30 個人都報名成功。現在輪到第 31 個人，沒有名額了。', false);
      };
      press(btn, () => {
        const r = calc.send(left, again); ga('form'); if (r.say === 'full') return;
        left = r.left; again = true; draw();
        say(r.say === 'ok' ? `報名成功！你是第 ${30 - left} 個人。` : '這個信箱已經報過了，人數沒有變。', r.say === 'ok');
      });
      btn.removeAttribute('aria-pressed');
      next.addEventListener('click', () => { if (who === people.length - 1) { who = 0; left = 3; } else who += 1; again = false; say('', true); draw(); btn.focus({ preventScroll: true }); });
      draw();
    },
    diff(w) {
      const li = all('.fz-diff__l > li', w), box = li.map((x) => x.firstElementChild), bad = li.map((x) => !x.hasAttribute('data-ok')), picked = new Set();
      const go = w.querySelector('[data-go]'), again = w.querySelector('[data-again]'), out = w.querySelector('[data-out]');
      box.forEach((b, i) => press(b, () => {
        if (w.classList.contains('is-done')) return;
        if (!picked.delete(i)) picked.add(i);
        b.setAttribute('aria-pressed', picked.has(i)); ga('diff');
      }));
      go.addEventListener('click', () => {
        if (!picked.size) { out.textContent = '先點出你覺得沒叫它改的那幾處。'; return; }
        const r = calc.diff(bad, picked);
        w.classList.add('is-done'); go.hidden = true; again.hidden = false;
        out.textContent = !r.miss && !r.wrong ? `${r.all} 處都抓到了。第 3 處最難，因為這個月跑起來一模一樣。`
          : `沒叫它改的有 ${r.all} 處，你抓到 ${r.got} 處${r.wrong ? '；第 1 處其實是你要的' : ''}。每一處的說明寫在上面。`;
        out.focus({ preventScroll: true });
      });
      again.addEventListener('click', () => {
        picked.clear(); box.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        w.classList.remove('is-done'); go.hidden = false; again.hidden = true; out.textContent = ''; box[0].focus();
      });
    },
    py(w) {
      const sym = w.querySelector('[data-sym]'), btn = all('[data-op]', w), code = w.querySelector('.fz-py__code code'), said = w.querySelector('[data-copied]');
      const show = (op) => {
        sym.textContent = op === 'le' ? '<=' : '<';
        btn.forEach((b) => b.setAttribute('aria-pressed', b.dataset.op === op));
        all('[data-for]', w).forEach((x) => { x.hidden = x.dataset.for !== op; });
      };
      btn.forEach((b) => b.addEventListener('click', () => { show(b.dataset.op); ga('py'); }));
      w.querySelector('[data-copy-py]').addEventListener('click', async () => {
        ga('py');
        try { await navigator.clipboard.writeText(`${code.textContent}\n`); said.textContent = '複製好了，存成 .py 檔就能跑。'; }
        catch { said.textContent = '這個瀏覽器不讓網頁複製，請直接選取上面的程式。'; }
      });
      show('le');
    },
    ship(w) {
      const btn = all('[data-step]', w), at = all('[data-at]', w), say = all('[data-say]', w), again = w.querySelector('[data-again]');
      const show = (step) => {
        calc.fresh(step).forEach((on, i) => { at[i].classList.toggle('is-new', on); at[i].querySelector('[data-day]').textContent = on ? '週日' : '週六'; });
        btn.forEach((b, i) => { b.disabled = i !== step; b.classList.toggle('is-past', i < step); b.classList.toggle('ae-btn--primary', i === step); });
        say.forEach((s) => { s.hidden = +s.dataset.say !== step; });
        again.hidden = step === 0;
      };
      btn.forEach((b, i) => b.addEventListener('click', () => { show(i + 1); ga('ship'); (btn[i + 1] ?? again).focus({ preventScroll: true }); }));
      again.addEventListener('click', () => { show(0); btn[0].focus({ preventScroll: true }); });
      show(0);
    },
    fake(w) {
      const li = all('.fz-fake__l > li', w), out = w.querySelector('[data-out]'), again = w.querySelector('[data-again]');
      li.forEach((x) => press(x.firstElementChild, () => {
        if (w.classList.contains('is-done')) return;
        ga('fake'); x.classList.add('is-open'); x.firstElementChild.setAttribute('aria-pressed', 'true');
        if (!x.hasAttribute('data-bad')) { out.textContent = '這一條跟主辦人說的一樣，再找找。'; return; }
        w.classList.add('is-done'); again.hidden = false;
        out.textContent = '抓到了。程式能跑、測試全過，還是可能做錯整件事。';
      }));
      again.addEventListener('click', () => {
        w.classList.remove('is-done'); again.hidden = true; out.textContent = '';
        li.forEach((x) => { x.classList.remove('is-open'); x.firstElementChild.setAttribute('aria-pressed', 'false'); }); li[0].firstElementChild.focus();
      });
    },
  };
  for (const w of all('[data-fz]', document)) { parts[w.dataset.fz](w); w.classList.add('is-on'); }
};

if (typeof document !== 'undefined') start();
