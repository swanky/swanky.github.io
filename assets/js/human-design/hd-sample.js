// 深度報告示範頁：圖跟著段落亮、五個畫面的計數、報告原頁放大。沒有這支程式，文字與原頁縮圖仍可閱讀。
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const track = (name, params) => { if (window.gtag) window.gtag('event', name, params || {}); };

  // 圖跟著段落亮：取「閱讀線」上的那一段。手機的圖佔掉上方，閱讀線往下移。
  const chart = $('hs-chart');
  const steps = [...document.querySelectorAll('.hs-step')];
  let queued = false;
  function sync() {
    queued = false;
    const stage = chart.closest('.hs-stage').getBoundingClientRect();
    const stacked = window.matchMedia('(max-width: 767px)').matches;
    const line = stacked ? Math.max(stage.bottom, 0) + 120 : window.innerHeight * 0.42;
    let current = steps[0];
    for (const step of steps) if (step.getBoundingClientRect().top <= line) current = step;
    if (chart.dataset.active === current.dataset.step) return;
    chart.dataset.active = current.dataset.step;
    $('hs-now').firstElementChild.textContent = current.dataset.now;
    $('hs-now').lastElementChild.textContent = current.dataset.basis;
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sync); } };
  if (chart && steps.length) {
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    sync();
  }

  // 五個畫面：只在頁面上計數，不記錄、不送出
  const five = $('hs-five');
  five?.addEventListener('change', () => {
    const total = five.querySelectorAll('fieldset').length;
    const yes = five.querySelectorAll('input[value="y"]:checked').length;
    const no = five.querySelectorAll('input[value="n"]:checked').length;
    $('hs-count').textContent = yes + no < total
      ? `已回答 ${yes + no}／${total}`
      : `這一次：${yes} 題要、${no} 題不要。先記下每一題的答案，隔兩天再答一次，再對照下面。`;
  });

  // 報告原頁放大
  const viewer = $('hs-viewer');
  const pages = [...document.querySelectorAll('.hs-page')];
  let at = 0;
  function show(i) {
    at = Math.max(0, Math.min(pages.length - 1, i));
    const d = pages[at].dataset;
    $('hs-viewer-img').src = d.full;
    $('hs-viewer-img').alt = `報告原頁第 ${d.no} 頁：${d.title}`;
    $('hs-viewer-title').textContent = `${d.title}　${at + 1}／${pages.length}`;
    viewer.querySelector('[data-act="prev"]').disabled = at === 0;
    viewer.querySelector('[data-act="next"]').disabled = at === pages.length - 1;
    viewer.querySelector('.hs-viewer-body').scrollTo(0, 0);
  }
  if (viewer?.showModal) {
    let opened = false;
    pages.forEach((b, i) => b.addEventListener('click', () => {
      show(i); viewer.showModal();
      document.documentElement.style.overflow = 'hidden';
      if (!opened) { opened = true; track('hd_sample_pages_opened', { page: b.dataset.no }); }
    }));
    viewer.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'close') viewer.close();
      if (act === 'prev') show(at - 1);
      if (act === 'next') show(at + 1);
    });
    viewer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    viewer.addEventListener('close', () => { document.documentElement.style.overflow = ''; pages[at].focus(); });
  }

  // 讀完：看到最後的申請區才算，一次
  const cta = $('hs-cta');
  if (cta && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((x) => x.isIntersecting)) { track('hd_sample_finished'); seen.disconnect(); }
    }, { threshold: 0.4 });
    seen.observe(cta);
  }
}());
