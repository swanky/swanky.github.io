(() => {
  'use strict';
  const prints = document.querySelector('#prints');
  const controls = document.querySelector('.ps-modes');
  const caption = document.querySelector('#ps-caption');
  const observations = {
    hands: '先在心裡選一張，再按「看眼神」。針身、扇骨和簾子的斜線，把你的目光帶向哪裡？',
    gaze: '我選掀簾。她的目光直直迎過來。你猜的那一張，眼神和手勢往同一個方向嗎？',
    scene: caption.textContent
  };
  function choose(view) {
    prints.dataset.view = view;
    for (const button of controls.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    }
    caption.textContent = observations[view];
  }
  for (const button of controls.querySelectorAll('button')) {
    button.addEventListener('click', () => choose(button.dataset.view));
  }
  controls.hidden = false;
  choose('hands');

  const share = document.querySelector('#ps-share');
  const status = document.querySelector('#ps-status');
  const url = document.querySelector('link[rel="canonical"]').href;
  const text = '只看手，猜哪一張潘金蓮正在看你。先選一張，再把眼神打開。';
  share.hidden = false;
  share.addEventListener('click', async () => {
    if (navigator.share) {
      try { await navigator.share({ text, url, title: document.title }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(text + '\n' + url);
      status.textContent = '已複製題目和連結';
    } catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.setAttribute('aria-label', '請複製題目和連結');
      field.value = text + '\n' + url;
      status.replaceChildren(field);
      field.select();
    }
  });
})();
