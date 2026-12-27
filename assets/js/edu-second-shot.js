/* 同一個網址可以指到一組互拍練習。沒有腳本時，五組都是普通的頁內連結。 */
(() => {
  const roll = document.querySelector('.shot-roll');
  if (!roll) return;
  const pairs = [...roll.querySelectorAll('.shot-pair')];
  const links = [...roll.querySelectorAll('.shot-choices a')];
  const send = roll.querySelector('.shot-send');
  const button = send.querySelector('button');
  const status = send.querySelector('[role="status"]');
  const manual = send.querySelector('input');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  let selected;

  function show(pair) {
    selected = pair;
    for (const item of pairs) item.hidden = item !== pair;
    for (const link of links) {
      if (link.hash === '#' + pair.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    status.textContent = '';
    manual.hidden = true;
  }

  const fromHash = () => pairs.find(pair => '#' + pair.id === location.hash);
  pairs.forEach(pair => { pair.querySelector('h3').hidden = true; });
  show(fromHash() || pairs[0]);
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      show(document.getElementById(link.hash.slice(1)));
      history.replaceState(history.state, '', link.hash);
    });
  }
  window.addEventListener('hashchange', () => {
    const pair = fromHash();
    if (pair) {
      show(pair);
      pair.scrollIntoView();
    }
  });

  // 僅分享正式網址和已知的練習名稱，略過來訪時附帶的參數。
  send.hidden = false;
  if (!navigator.share) button.textContent = '複製這組練習的連結';
  button.addEventListener('click', async () => {
    const url = canonical + '#' + selected.id;
    status.textContent = '';
    manual.hidden = true;
    if (navigator.share) {
      try {
        await navigator.share({ url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = '已複製，可以貼給朋友了。';
    } catch {
      status.textContent = '請手動複製下方的連結。';
      manual.value = url;
      manual.hidden = false;
      manual.select();
    }
  });
})();
