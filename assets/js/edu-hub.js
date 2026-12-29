/* 教育首頁：1) 選一種情況，地圖把路線亮起來 2) 三個問題排出課程建議單 3) 檢查燈牆。沒有 JavaScript 時，地圖、課程和證據都照樣讀得到。 */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ga = (n, p) => { if (window.gtag) window.gtag('event', n, Object.assign({ from_page: location.pathname }, p)); };

  /* ---- 學習地圖 ---- */
  const mp = $('[data-mp]');
  if (mp) {
    const Y = { se: 94, ai: 235, w: 376 }, HINT = '不知道從哪裡開始，就點你是誰。', at = (id) => { if (id === 'team') return [1095, 235]; const li = $(`[data-id="${id}"]`, mp); return [Number(li.style.getPropertyValue('--x')), Y[id.replace(/\d/, '')]]; };
    const btns = $$('.mp__r button', mp), say = $('.mp__say', mp), go = $('.mp__go', mp), all = document.createElement('button'); $('.mp__r', mp).hidden = false; say.textContent = HINT;
    all.type = 'button'; all.className = 'mp__all'; all.textContent = '看整張地圖'; all.hidden = true; $('.mp__m', mp).after(all);
    const pick = (b) => {
      const ids = b ? b.dataset.pick.split(',') : []; btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); mp.classList.toggle('has-pick', !!b); all.hidden = !b;
      $$('[data-id]', mp).forEach((n) => n.classList.toggle('is-pick', ids.includes(n.dataset.id))); $$('.mp__l', mp).forEach((l) => l.classList.toggle('is-empty', !!b && !$('.is-pick', l))); say.textContent = b ? b.dataset.say : HINT;
      if (ids.includes('team')) { const a = document.createElement('a'); a.href = '#enterprise'; a.textContent = '直接排一張課程建議單'; say.append(a); }
      const p = ids.map(at); go.setAttribute('d', p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, c] = p[i - 1], m = (a + x) / 2; return y === c ? `L${x} ${y}` : `C${m} ${c} ${m} ${y} ${x} ${y}`; }).join(''));
      if (b && !still) { const L = go.getTotalLength(); go.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 1500, easing: 'cubic-bezier(.4,0,.2,1)' }); }
      if (b) ga('edu_filter', { widget: 'hub_map', zone: 'hub' });
    };
    btns.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => pick(b.getAttribute('aria-pressed') === 'true' ? null : b)); }); all.addEventListener('click', () => { pick(null); btns[0].focus({ preventScroll: true }); mp.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); });
  }

  /* ---- 課程建議單：短的方案只寫那個方案自己做得到的事，九堂的成果只有選九堂才列 ---- */
  const pl = $('[data-pl]');
  if (pl) {
    const D = JSON.parse($('.pl__d', pl).textContent), form = $('.pl__q', pl), sheet = $('.pl__s', pl), o = (k) => $(`[data-o="${k}"]`, sheet), copy = $('.pl__c', pl), tab = $('.pl__bar', pl); form.hidden = false; copy.hidden = false;
    const PICK = { tool: ['01', '02', '04'], ship: ['05', '08', '09'], keep: ['04', '06', '07'] }, FALL = { tool: 0, ship: 1, keep: 0 }, TOP = ['主管與決策者', 'PM、企劃、行銷'], CODE = { A: '不要求寫程式。', B: '', C: '會有比較多系統與操作細節。' }; let touched = false;
    const val = (n) => form.elements[n].value, label = (n) => $(`input[name=${n}]:checked + span`, form).textContent.replace(/\u200b/g, ''), least = (d) => parseInt(d, 10);
    const plan = () => {
      const who = val('who'), why = val('why'), time = val('time');
      if (PICK[why]) {
        /* 時間還沒定：先從短的開始，不塞九堂（/enterprise/ 的承諾）；主管和 PM 一律從導入工作坊開始（課程頁常見問題的說法） */
        const i = time !== '' ? Number(time) : TOP.includes(who) ? 0 : FALL[why], f = D.formats[i], ls = PICK[why].map((id) => D.lessons.find((l) => l.id === id)), full = i === 2;
        return { service: 'agentic_engineering_training', who, name: `${f.plain_name || f.name}，${f.duration}`, text: f.plain, lab: '完整九堂裡，和你們最有關的三堂', key: ls.map((l) => l.plain), lab2: full ? '這三堂帶走' : '', take: full ? ls.map((l) => l.plain_take) : [], state: full ? '企業試辦方案' : '', note: `${full ? '完整九堂目前是企業試辦方案，每個人都要動手完成練習專案。' : why === 'keep' && time === '' ? '想把做法留在團隊裡，之後可以接完整九堂（企業試辦方案）。' : '方法換別的工具也能用，以 Claude Code 為主要示範。'}${!full && TOP.includes(who) ? '不寫程式也能參加，實作深度依團隊組成調整。' : ''}實作用公開或練習專案，不需要交出公司的程式碼。` };
      }
      const w = D.paths.find((x) => x.id === why), ms = w.modules.split('・').map((m) => { const x = D.modules.find((y) => y.id === m); return x ? x.name : m; }), s = D.shorts[0], brief = time === '0' || (time === '1' && least(w.duration) > 4);
      if (brief) return { service: 'web3_training', who, name: `Web3 ${s.name}，${s.duration}`, text: '把一個主題講清楚，讓大家先有共同的理解。', lab: '主題從這裡挑一個', key: ms, lab2: `完整路徑 ${w.duration}，上完能做到`, take: [w.outcome], state: '', note: `${CODE[w.id]}不推薦買賣，也不提供投資建議。` };
      return { service: 'web3_training', who, name: `Web3 企業培訓：${w.name}，${w.duration}`, text: w.outcome, lab: `從 ${ms.length} 個模組裡挑`, key: ms, lab2: '', take: [], state: '', note: `時數依角色和目標組合。${CODE[w.id]}不推薦買賣，也不提供投資建議。` };
    };
    const brief = (p) => [`課程建議：${p.name}`, `誰要上：${label('who')}`, `想解決：${label('why')}`, `可排時間：${label('time')}`, `上完有什麼：${p.text}`, `${p.lab}：${p.key.join('；')}`, p.lab2 && `${p.lab2}：${p.take.join('；')}`, p.state && `狀態：${p.state}`].filter(Boolean).join('\n');
    const fill = (ul, xs) => ul.replaceChildren(...xs.map((x) => { const li = document.createElement('li'); li.textContent = x; return li; }));
    const draw = () => {
      const p = plan(); ['name', 'text', 'lab', 'lab2', 'note'].forEach((k) => { o(k).textContent = p[k]; }); o('who').textContent = `給${p.who}`; fill(o('key'), p.key); fill(o('take'), p.take); o('lab2').hidden = o('box2').hidden = !p.lab2; $('b', tab).textContent = p.name;
      const a = o('go'); a.dataset.ezService = p.service; a.href = a.getAttribute('href').replace(/service=[a-z0-9_]+/, `service=${p.service}`); if (touched) { sheet.classList.remove('is-turn'); void sheet.offsetWidth; sheet.classList.add('is-turn'); }
    };
    form.addEventListener('change', () => { if (!touched) ga('edu_practice', { widget: 'course_planner', zone: 'hub' }); touched = true; draw(); });
    o('go').addEventListener('click', () => { try { sessionStorage.setItem('edu_brief', `${brief(plan())}\n\n團隊人數：\n希望日期：\n目前卡住的事：\n`); } catch (e) { /* 存不了就算了，洽詢頁照樣能填 */ } });
    copy.addEventListener('click', () => { const p = plan(), old = copy.textContent, t = `${brief(p)}\n\n費用：確認需求後提供\n講師：史旺基（師大資工博士、大型電信業技術主管）\n課綱與講師介紹：${location.origin}/education/${p.service === 'web3_training' ? 'crypto/enterprise' : 'agentic-engineering'}/?from=brief\n洽詢：${location.origin}/contact/?service=${p.service}&from=brief`; const done = (m) => { copy.textContent = m; setTimeout(() => { copy.textContent = old; }, 1800); }; navigator.clipboard.writeText(t).then(() => { done('複製好了'); ga('edu_copy', { widget: 'course_planner', zone: 'hub' }); }, () => done('這個瀏覽器不能複製')); });
    /* 手機：選項和建議單不在同一個畫面，底部先告訴訪客目前排出哪一種 */
    if ('IntersectionObserver' in window) { let q = false, s = false; const flip = () => tab.classList.toggle('is-on', touched && q && !s); new IntersectionObserver(([e]) => { q = e.isIntersecting; flip(); }).observe(form); new IntersectionObserver(([e]) => { s = e.isIntersecting; flip(); }, { rootMargin: '0px 0px -90px 0px' }).observe(sheet); form.addEventListener('change', flip); }
    draw();
  }

  /* ---- 檢查燈牆：一格一道檢查，由左到右亮起來 ---- */
  $$('[data-wl]').forEach((fig) => {
    const cv = $('canvas', fig), n = Number(fig.dataset.wl), c = cv.getContext('2d'); let w = 0, cols = 0, s = 0, t0 = 0, seen = false;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return; s = Math.sqrt((W * H) / n); let rows = Math.max(1, Math.floor(H / s)); cols = Math.ceil(n / rows); s = Math.min(W / cols, H / rows); cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); w = W; draw(still || seen ? 1 : 0, 0); };
    const rnd = (i) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
    const draw = (k, t) => { c.clearRect(0, 0, w, cv.clientHeight); const r = Math.min(5.2, s * 0.32); for (let i = 0; i < n; i++) { const x = Math.floor(i / Math.ceil(n / cols)), y = i % Math.ceil(n / cols), lit = k * 1.25 - (x / cols) - rnd(i) * 0.2; c.globalAlpha = lit > 0 ? 0.72 + 0.28 * Math.sin(t / 520 + rnd(i) * 6.28) : 1; c.fillStyle = lit > 0 ? (lit < 0.05 ? '#fff' : rnd(i + 9) > 0.86 ? '#ffd257' : '#1fe0a4') : '#28336b'; c.beginPath(); c.arc((x + 0.5) * s, (y + 0.5) * s, r, 0, 6.3); c.fill(); } };
    size(); addEventListener('resize', size); if (still) return;
    let on = false; const run = (t) => { if (!on) return; if (!t0) t0 = t; const k = Math.min(1, (t - t0) / 2600); if (k === 1) seen = true; draw(k, k < 1 ? 0 : t); requestAnimationFrame(run); };
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; requestAnimationFrame(run); } else if (!e.isIntersecting) on = false; }, { threshold: 0.2 }).observe(cv);
  });
})();
