// These rules describe this simulated order only. Amounts use hundredths of a coin.
export function tryCharge(allowed, purpose, spent) {
  if (purpose === 'disguised') return [spent, '已擋下。這筆寫著「查詢費」，收款人卻是工作室，不在准付的名單上。付款工具會核對錢要給誰、付多少。'];
  if (purpose !== 'lookup') return [spent, allowed && spent < 2
    ? '已擋下，用途不符。額度還有 ' + ((2 - spent) / 100).toFixed(2) + ' 枚，可是只准拿來查詢。訂金要另外取得同意。'
    : '已擋下，用途不符。即使只付 0.01 枚，訂金也要另外取得同意。'];
  if (!allowed) return [spent, '已擋下。這次只准免費問，先請客人核准查詢費。'];
  if (spent >= 2) return [spent, '已擋下第三筆。單筆 0.01 枚雖然合格，累計會到 0.03 枚，超過 0.02 枚。'];
  return [spent + 1, spent ? '已付第二筆，額度用完了。試試再查一次。' : '已付第一筆，還能再查一次。'];
}

export function checkPayee(book, quote, target) {
  if (book !== 'B') return '先停，代理名冊還沒完成交接。請工作室先更新為 B，保留本單的收款約定。';
  if (quote !== target) return '先停。名冊已改為 B，但報價和轉帳仍是 ' + quote + '。請店家按這張訂單的約定重開給 ' + target + ' 的報價。';
  return target === 'A'
    ? '本單可由 A 代收。名冊是 B，報價和轉帳都是 A，兩者靠有效的代收約定連起來。別把約定套到下一張單。'
    : '本單收款人核對通過。報價和轉帳都是獨立確認過的 B。實際簽名前仍要核對用途、金額與期限。';
}

export function refund(contract, both) {
  if (contract === 'station') return '依日報這一條不退。微量 T 未達 0.01 英吋，停拍紀錄不會改變這個門檻。';
  return both ? '符合停拍約定，交工作室辦理退款。要再核對回款紀錄。'
    : '目前只有客人確認。保留停拍紀錄，由工作室值班主管在下一個工作日中午前複核，先不拒絕也不匯款。';
}

function setUpDemos(root) {
  const limits = root.querySelector('[data-limits]');
  const status = (el, message) => { el.querySelector('[role=status]').textContent = message; };
  const enabled = () => limits.querySelector('[value=fee]').checked;
  let spent = 0;
  function charge(purpose) {
    const [next, message] = purpose === 'reset'
      ? [0, enabled() ? '先按一次「查一次」，再試著付訂金。' : '目前只准免費問，付費請求會被擋下。']
      : tryCharge(enabled(), purpose, spent);
    spent = next;
    limits.querySelector('[data-paid]').textContent = (spent / 100).toFixed(2);
    limits.querySelectorAll('[data-unit]').forEach((unit, i) => {
      unit.classList.toggle('used', i < spent);
      unit.textContent = '第 ' + (i + 1) + ' 筆' + (i < spent ? ' ✓' : '');
    });
    status(limits, message);
  }
  limits.onchange = () => status(limits, enabled()
    ? '已准付查詢費。本次已付金額保留，剩餘查詢額度 ' + ((2 - spent) / 100).toFixed(2) + ' 枚。'
    : '目前只准免費問，已停用付費查詢。先前已付的金額保留。');
  limits.querySelector('[data-ask]').onclick = () => charge('lookup');
  limits.querySelector('[data-deposit]').onclick = () => charge('deposit');
  limits.querySelector('[data-fake]').onclick = () => charge('disguised');
  limits.querySelector('[data-again]').onclick = () => charge('reset');

  const pay = root.querySelector('[data-recipient]');
  const target = () => pay.querySelector('[value=agent]').checked ? 'A' : 'B';
  let book, quote;
  function check() {
    pay.querySelector('[data-book]').textContent = book;
    pay.querySelector('[data-quote]').textContent = quote;
    pay.querySelector('[data-to]').textContent = quote;
    status(pay, checkPayee(book, quote, target()));
  }
  pay.onchange = check;
  pay.querySelector('[data-registry]').onclick = () => { book = 'B'; check(); };
  pay.querySelector('[data-renew]').onclick = () => { quote = target(); check(); };
  const resetPay = () => { book = quote = 'A'; check(); };
  pay.querySelector('[data-again]').onclick = resetPay;

  const receipt = root.querySelector('[data-receipt]');
  function reconcile(ok) {
    receipt.querySelector('[data-booked]').textContent = ok ? '週六 15 時' : '待查';
    status(receipt, ok ? '工作室已將轉帳 28 配到訂單 07，回覆週六下午三點已保留。這時才有訂位確認。' :
      '能查到錢進了 B，還缺這個時段的訂位確認。先查原訂單。');
  }
  receipt.querySelector('[data-trace]').onclick = () => reconcile(true);
  receipt.querySelector('[data-again]').onclick = () => reconcile(false);

  const weather = root.querySelector('[data-weather]');
  const fields = [...weather.querySelectorAll('dd')];
  const station = fields.map(el => el.textContent);
  const stop = ['河濱外拍現場', '週六下午三點到四點', '訂單上的因雨停拍紀錄', '客人和工作室都確認'];
  weather.onchange = () => {
    const useStation = weather.querySelector('[value=station]').checked;
    fields.forEach((el, i) => { el.textContent = (useStation ? station : stop)[i]; });
    status(weather, useStation ? '測站這一題，練習給的是 80%。' : '現場停拍的機率未知。測站的 80% 不能搬過來。');
  };

  const rain = root.querySelector('[data-refund]');
  rain.onchange = () => status(rain, refund(rain.querySelector('[name=contract]:checked').value, rain.querySelector('[name=confirmed]').checked));
  root.querySelectorAll('.al-demo [hidden]').forEach(node => { node.hidden = false; });
  return () => {
    root.querySelectorAll('.al-demo input').forEach(el => { el.checked = el.defaultChecked; });
    charge('reset');
    resetPay();
    reconcile(false);
    weather.onchange();
    rain.onchange();
    root.querySelector('[data-score-reset]')?.click();
  };
}

async function copyText(text, button, label) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = '已複製';
    setTimeout(() => { button.textContent = label; }, 1600);
  } catch {
    window.prompt('請選取下方內容並複製', text);
  }
}

function init(root) {
  const scenes = [...root.querySelectorAll('.al-scene')];
  const map = [...root.querySelectorAll('.al-map a')];
  const steps = scenes.filter(scene => scene.querySelector('.al-choice'));
  const record = root.querySelector('#al-record');
  const key = 'swanky:agent-lab:1';
  const resetDemos = setUpDemos(root);
  resetDemos();
  const invite = root.querySelector('a[data-invite]');
  invite.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    copyText(invite.href, invite, '複製下一題〈三個 A 能信嗎？〉的連結');
  });
  invite.textContent = '複製下一題〈三個 A 能信嗎？〉的連結';
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(key)) || {}; } catch {}
  let answers = {};
  function refresh() {
    let done = 0;
    record.querySelector('ol').replaceChildren(...steps.map((scene, i) => {
      const chosen = scene.querySelector('[aria-pressed=true]');
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + scene.id;
      link.textContent = map[i].lastChild.textContent;
      li.append(link, '　' + (chosen?.textContent || '還沒選'));
      if (chosen) {
        const correct = chosen.dataset.state === 'ok';
        if (correct) done++;
        li.append(correct ? ' ✓' : '（再試一次）');
        map[i].dataset.done = chosen.dataset.state;
      } else delete map[i].dataset.done;
      return li;
    }));
    root.querySelector('progress').value = done;
    root.querySelector('#al-progress').textContent = '已答對 ' + done + ' / ' + steps.length;
    try { sessionStorage.setItem(key, JSON.stringify(answers)); } catch {}
  }

  steps.forEach(scene => {
    const panel = scene.querySelector('.al-choice');
    const buttons = [...panel.querySelectorAll('[data-option]')];
    const notes = panel.querySelectorAll('.al-explain span');
    const output = panel.querySelector('.al-feedback');
    function choose(index) {
      buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(index === n)));
      answers[scene.id] = index;
      const correct = String(index) === panel.dataset.answer;
      output.dataset.state = correct ? 'ok' : 'retry';
      output.textContent = (correct ? '答對了。' : '再想一下。') + notes[index].textContent;
    }
    buttons.forEach((button, i) => {
      button.hidden = false;
      button.dataset.state = panel.dataset.answer === String(i) ? 'ok' : 'retry';
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => { choose(i); refresh(); };
    });
    const index = saved[scene.id];
    if (Number.isInteger(index) && buttons[index]) choose(index);
    const share = scene.querySelector('.al-bottom a');
    const url = share.href;
    const label = '複製這一幕的連結';
    const copy = document.createElement('button');
    copy.className = 'al-copy';
    copy.textContent = label;
    copy.onclick = () => copyText(url, copy, label);
    share.replaceWith(copy);
  });
  root.querySelector('[data-progress]').hidden = false;
  record.hidden = false;
  refresh();

  const copy = root.querySelector('[data-copy]');
  copy.hidden = false;
  copy.onclick = () => copyText([...root.querySelectorAll('#al-card h3, #al-card li')].map(el => el.textContent).join('\n') +
    '\n' + location.origin + location.pathname + '#takeaway', copy, '複製三問卡');

  function show(move) {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id ? document.getElementById(id) : null;
    // Directory, individual figures, the exercise and the county rows all have durable URLs.
    if (target?.id === 'figures') target.open = true;
    if (target && !target.closest('.al-scene') && scenes.some(scene => scene.hidden)) return;
    const current = target?.closest('.al-scene') || scenes[0];
    scenes.forEach((scene, i) => {
      scene.hidden = scene !== current;
      if (scene === current) map[i].setAttribute('aria-current', 'step');
      else map[i].removeAttribute('aria-current');
    });
    if (target && move && current.contains(target)) {
      for (let el = target; el && el !== current; el = el.parentElement) {
        if (el.matches('details')) el.open = true;
      }
      if (!target.hasAttribute('tabindex') && !target.matches('a,button,summary')) target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start', behavior:'instant'});
    }
  }
  const zoom = root.querySelector('.al-zoom');
  const image = zoom.querySelector('img');
  const scale = zoom.querySelector('[data-scale]');
  const pan = zoom.querySelector('.al-pan');
  function zoomTo(detail) {
    pan.classList.toggle('is-large', detail);
    scale.textContent = detail ? '看全圖' : '放大';
    pan.scrollTop = pan.scrollLeft = 0;
  }
  scale.onclick = () => zoomTo(!pan.classList.contains('is-large'));
  zoom.addEventListener('close', () => image.removeAttribute('src'));
  zoom.addEventListener('click', event => { if (event.target === zoom) zoom.close(); });
  root.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    if (link.matches('.al-enlarge') && zoom.showModal) {
      event.preventDefault();
      const thumb = link.querySelector('img');
      image.src = link.querySelector('picture') ? thumb.currentSrc || link.href : link.href;
      image.alt = thumb.alt;
      zoom.querySelector('a').href = image.src;
      zoom.showModal();
      zoomTo(true);
    } else if (link.matches('.al-tools a[href^="#diagram-"]')) {
      event.preventDefault();
      copyText(link.href, link, '複製圖解連結');
    } else if (link.hash && link.href === location.href) {
      show(true);
    }
  });
  root.querySelectorAll('.al-tools a[href^="#diagram-"]').forEach(link => { link.textContent = '複製圖解連結'; });
  window.addEventListener('hashchange', () => show(true));
  show(true);
  root.querySelector('#al-reset').onclick = () => {
    answers = {};
    root.querySelectorAll('[data-option]').forEach(button => button.setAttribute('aria-pressed', 'false'));
    root.querySelectorAll('.al-feedback').forEach(p => { p.textContent = ''; });
    root.querySelectorAll('details').forEach(el => { el.open = false; });
    resetDemos();
    refresh();
    if (location.hash !== '#permission') location.hash = 'permission';
    else show(true);
  };
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('main.al');
  if (root) init(root);
}
