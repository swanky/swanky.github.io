/* 模特兒課兩頁（front matter 寫 skin: lens）：
   1) 紅蠟筆：[data-ink] 捲進畫面才一筆一筆畫出來。
   2) 印樣：點哪一格，紅圈就圈哪一格，大張照片換成那一張。
   3) 先試一句：說一句情境 → 等兩三秒 → 按下快門，看鏡頭會看到什麼。不會打開訪客的鏡頭。
   4) 那天的三小時：太陽跟著捲動往下走。
   5) 洽詢小卡：點選之後組成一段話，帶進洽詢表單；只存在這個分頁。
   沒有 JavaScript 時內容都在；使用者要求減少動態時，筆觸和太陽直接到定位。 */
(() => {
  const main = document.querySelector('.lx'); if (!main) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (s, r = main) => r.querySelector(s), $$ = (s, r = main) => [...r.querySelectorAll(s)];
  main.classList.add('lx-js');

  /* ---- 紅蠟筆 ---- */
  const ink = (el) => el.classList.add('is-ink');
  if (still || !('IntersectionObserver' in window)) $$('[data-ink]').forEach(ink);
  else { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { ink(e.target); io.unobserve(e.target); } }), { threshold: 0.55 }); $$('[data-ink]').forEach((el) => io.observe(el)); }

  /* ---- 印樣 ---- */
  $$('[data-lx=proof]').forEach((box) => {
    const frame = $('.lx-pt__b', box), bs = $$('button', box); let want = null; const mark = (b) => requestAnimationFrame(() => requestAnimationFrame(() => ink(b)));
    mark(bs.find((b) => b.getAttribute('aria-pressed') === 'true'));
    bs.forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return; bs.forEach((x) => { x.setAttribute('aria-pressed', String(x === b)); x.classList.remove('is-ink'); }); mark(b); want = b;
      const im = new Image(); im.alt = b.dataset.alt; im.width = 1367; im.height = 2048; im.src = b.dataset.src;
      im.decode().then(() => { if (want !== b) return; im.className = 'is-dev'; frame.append(im); setTimeout(() => { while (frame.children.length > 1 && frame.lastElementChild === im) frame.firstElementChild.remove(); }, still ? 0 : 1750); }).catch(() => {});
    }));
  });

  /* ---- 先試一句 ---- */
  const cam = $('[data-lx=cam]');
  if (cam) {
    const cues = JSON.parse($('.lx-cues', cam).textContent), vf = $('.lx-vf', cam), q = $('.lx-vf__q', cam), k = $('.lx-vf__k', cam), lab = $('.lx-vf__l', cam), res = $('.lx-vf__r', cam), see = $('[data-see]', cam), fix = $('[data-fix]', cam), fixB = $('.lx-vf__f', cam), sh = $('.lx-sh', cam), gs = $$('.lx-vf__g button', cam);
    let at = cues.findIndex((c) => c.n === vf.dataset.n), run = 0, busy = false; const wait = (ms, id) => new Promise((ok, no) => setTimeout(() => (id === run ? ok() : no()), ms));
    const say = (t) => { lab.textContent = t; }, state = (s) => { vf.classList.remove('is-say', 'is-wait', 'is-shot'); if (s) vf.classList.add(s); };
    const show = (i) => {
      run++; busy = false; at = i; const c = cues[i]; vf.dataset.g = c.g; state(''); res.hidden = true; fix.hidden = true; fixB.hidden = false; say('試這一句'); sh.setAttribute('aria-label', '按下快門，試這一句');
      k.innerHTML = `<b>${c.n}</b>${c.t}`; q.textContent = ''; `「${c.say}」`.match(/[^，。：、」]+[，。：、」]*/g).forEach((p) => { const s = document.createElement('span'); s.textContent = p; q.append(s); });
      see.lastChild.textContent = c.see; fix.lastChild.textContent = c.fix; gs.forEach((b, n) => b.setAttribute('aria-pressed', String(n === c.g)));
    };
    const shoot = async () => {
      if (busy) return show(at); const id = ++run; busy = true; res.hidden = true; fix.hidden = true; fixB.hidden = false; const ps = [...q.children]; sh.setAttribute('aria-label', '重來一次');
      try {
        state('is-say'); say('放在心裡想一遍'); if (still) await wait(1200, id); else { ps.forEach((p) => p.classList.add('is-off')); for (const p of ps) { p.classList.remove('is-off'); await wait(340 + p.textContent.length * 105, id); } }
        state('is-wait'); say('等兩三秒'); await wait(2900, id);
        state('is-shot'); say('再試一次'); res.hidden = false; busy = false; sh.setAttribute('aria-label', '再試一次這一句');
      } catch (e) { ps.forEach((p) => p.classList.remove('is-off')); }
    };
    sh.addEventListener('click', shoot); fixB.addEventListener('click', () => { fix.hidden = false; fixB.hidden = true; });
    $('[data-next]', cam).addEventListener('click', () => { const g = cues[at].g, own = cues.map((c, i) => i).filter((i) => cues[i].g === g); show(own[(own.indexOf(at) + 1) % own.length]); });
    gs.forEach((b, n) => b.addEventListener('click', () => show(cues.findIndex((c) => c.g === n)))); show(at);
  }

  /* ---- 太陽 ---- */
  $$('[data-lx=sky]').forEach((sky) => {
    let raf = 0; const put = () => { raf = 0; const r = sky.getBoundingClientRect(), tall = r.height > innerHeight * 0.8, p = tall ? (innerHeight * 0.55 - r.top) / r.height : (innerHeight * 0.95 - r.top) / (innerHeight * 0.72); sky.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3)); };
    if (still) return; put(); addEventListener('scroll', () => { raf = raf || requestAnimationFrame(put); }, { passive: true }); addEventListener('resize', put);
  });

  /* ---- 洽詢小卡 ---- */
  const card = $('[data-lx=card]');
  if (card) {
    const out = $('pre', card), go = $('a.ez-btn', card), sets = $$('fieldset', card);
    const text = () => ['想洽詢：模特兒鏡頭表現一對一課程', ...sets.map((f) => { const v = $$('[aria-pressed=true]', f).map((b) => b.dataset.v || b.textContent.trim()); return `${f.dataset.k}：${v.join('、') || '（還沒選）'}`; })].join('\n');
    const pics = $('.lx-ps__i', card), put = () => { out.textContent = text(); };
    sets.forEach((f) => f.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; if (f.hasAttribute('data-one')) $$('button', f).forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', String(on)); b.classList.remove('is-ink'); if (on) requestAnimationFrame(() => requestAnimationFrame(() => ink(b))); put();
      const im = b.querySelector('img'); if (!im) return; if (on) { const c = im.cloneNode(); c.removeAttribute('width'); c.removeAttribute('height'); c.alt = ''; c.loading = 'eager'; c.sizes = '58px'; c.dataset.for = b.dataset.v; c.style.setProperty('--r', `${(pics.children.length % 2 ? 1 : -1) * 2.5}deg`); pics.append(c); } else { const c = [...pics.children].find((x) => x.dataset.for === b.dataset.v); if (c) c.remove(); } }));
    go.addEventListener('click', () => { try { sessionStorage.setItem('edu_brief', text().split('\n').filter((l) => !l.endsWith('（還沒選）')).join('\n') + '\n想補充：'); } catch (e) { /* 存不了就只是沒有先填好 */ } }); put();
  }
})();
