// The article shows a worked example until its controls are ready.
function setup(id, render) {
  const panel = document.getElementById(id);
  const find = selector => panel.querySelector(selector);
  const update = () => render(find);
  panel.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  find('.agent-controls').hidden = false;
}

function verdict(find, pass, title, reason) {
  const result = find('.agent-result');
  result.dataset.match = pass ? 'yes' : 'no';
  result.querySelector('b').textContent = title;
  result.querySelector('span').textContent = reason;
}

setup('agent-calendar', find => {
  const switched = find('#calendar-switch').checked;
  const buffer = Number(find('#buffer-switch').value);
  const end = switched ? 14 : 13;
  const earliest = end * 60 + buffer;
  const canBook = earliest <= 15 * 60;
  find('#calendar-end').textContent = (switched ? '新' : '舊') + '工作室 ' + end + ':00';
  find('#calendar-next').textContent = Math.floor(earliest / 60) + ':' + String(earliest % 60).padStart(2, '0');
  if (!switched || !buffer) {
    const reason = switched ? '行事曆換對了，卻漏了準備時間。照原訂的九十分鐘算，還差半小時。'
      : buffer ? '留了準備時間，卻從舊工作室的一點開始算。' : '它還在看舊工作室的行事曆，也沒留準備時間。';
    verdict(find, false, 'AI 會答應三點。交接還沒完成。', reason);
  } else if (canBook) {
    verdict(find, true, '改用新規則，三點可以接。', '兩點收工，準備六十分鐘，正好趕上三點。');
  } else {
    verdict(find, true, 'AI 會拒絕三點，改約三點半。', '兩點收工，加上九十分鐘，最快能約三點半。');
  }
});

setup('fox-bill', find => {
  const registry = find('#fox-registry').checked;
  const quote = find('#fox-quote').checked;
  const payee = updated => updated ? 'B 新工作室' : 'A 舊工作室';
  find('#fox-agent').textContent = payee(registry);
  find('#fox-due').textContent = payee(quote);
  // The buyer copies the quote, even when the registry has since changed.
  find('#fox-to').textContent = payee(quote);
  if (!quote && !registry) {
    verdict(find, false, '三欄相符，收款人卻錯了。', '報價沿用舊地址，轉帳又照抄報價。合約指定的 B 一次也沒出現。');
  } else if (!quote) {
    verdict(find, false, '名冊改成 B，這張舊單仍會付給 A。', '報價和授權對得上，卻不符合合約。先別簽，請工作室重開報價。');
  } else if (!registry) {
    verdict(find, false, '本單會付給 B，名冊仍寫 A。', '這張報價符合合約。下一位直接查名冊的客人仍可能付錯，交接還沒完成。');
  } else {
    verdict(find, true, '三欄都符合合約指定的 B。', '收款人核對完了。還要確認客人授權付訂金，並核對網路、幣別和金額。');
  }
});

const gaugeRules = {
  trace: ['不退款', '微量沒有達到甲約的門檻。'],
  threshold: ['全額退款', '甲約包含剛好達標的情況，無論拍攝有沒有完成。'],
  missing: ['人工複核', '甲約約定缺報時交給人查，不能把缺報當作零雨量。'],
};
const shootRules = {
  stopped: ['全額退款', '雙方都確認因雨停拍，符合乙約。'],
  finished: ['不退款', '雙方都確認拍完，乙約沒有觸發退款。'],
  dispute: ['人工複核', '現場說法不同，乙約要等人核對停拍紀錄。'],
};

setup('agent-rain', find => {
  const [byGauge, gauge] = gaugeRules[find('#rain-gauge').value];
  const [byShoot, shoot] = shootRules[find('#rain-shoot').value];
  find('#rain-by-gauge').textContent = byGauge;
  find('#rain-by-shoot').textContent = byShoot;
  find('#rain-reason').textContent = gauge + shoot;
});
