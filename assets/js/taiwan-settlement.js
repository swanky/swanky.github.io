// A、B 代表不同筆申購。輸入只有兩份紀錄的結果，無法推定先後或法律效力。
const status = {
  done: '已完成',
  void: '已撤銷',
  unknown: '待確認'
};
export function compareEntries(payment, gold, sameOrder) {
  if (!sameOrder) return 'unmatched';
  if (![payment, gold].every(v => v === 'done' || v === 'void')) return 'pending';
  if (payment !== gold) return 'conflict';
  return payment === 'done' ? 'paired' : 'cancelled';
}
const results = {
  unmatched: ['不能配成一筆', '兩筆的編號不同。找回同一筆申購的另一份紀錄，再比對雙方、金額與黃金數量。'],
  pending: ['資料還不夠', '這筆先別往下走，也別重送。待確認可能只是訊息晚到。先查最後狀態，保留原編號，避免重送時重複扣款。'],
  conflict: ['兩邊紀錄不一致，疑似單邊交付', '這筆先別往下走。一邊完成、另一邊已撤銷。若兩份都是最終紀錄，應列為異常，調出兩邊的明細和調整紀錄。'],
  paired: ['兩邊都記為完成', '兩筆狀態相符。只看最後一刻，還無法知道中途是否只有一方交付，也看不出黃金是否已出庫。'],
  cancelled: ['兩邊都記為撤銷', '先查最終紀錄，再比對前後餘額，確認沒有卡住的款項或仍可使用的黃金代幣。']
};

// 共用同一套判斷產生離線重現表。只匯出內建的假設案例。
export function worksheet() {
  const rows = [['教學假例', '付款編號', '跨行結算代幣狀態', '黃金編號', '黃金代幣狀態', '核對結果', '下一步']];
  for (const id of ['A', 'B']) {
    for (const p of Object.keys(status)) {
      for (const g of Object.keys(status)) {
        rows.push([rows.length, 'A', status[p], id, status[g], ...results[compareEntries(p, g, id === 'A')]]);
      }
    }
  }
  return rows.map(row => row.join(',')).join('\r\n') + '\r\n';
}

export function initLedger(root) {
  const money = root.querySelector('#ts-payment');
  const asset = root.querySelector('#ts-gold');
  const id = root.querySelector('#ts-order');
  const report = root.querySelector('[role="status"]');
  function update() {
    const code = compareEntries(money.value, asset.value, id.value === 'A');
    report.dataset.outcome = code;
    report.querySelector('strong').textContent = results[code][0];
    report.querySelector('p').textContent = results[code][1];
  }
  root.addEventListener('change', update);
  root.querySelector('[data-restore]').addEventListener('click', () => {
    money.value = 'done';
    asset.value = 'unknown';
    id.value = 'A';
    update();
  });
  root.querySelector('[data-download]').addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = '黃金交割核對練習.csv';
    a.href = URL.createObjectURL(new Blob(['\uFEFF', worksheet()], { type: 'text/csv;charset=utf-8' }));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  });
  update();
  root.hidden = false;
  window.addEventListener('pageshow', update);
}

// 央行對附件強制下載，網址裡的頁碼不會傳到已下載的檔案。
// 留著官方網頁連結，讓不支援對話框的瀏覽器也能找到原始附件。
function setupSources() {
  const guide = document.querySelector('.ts-reader');
  if (!guide?.showModal) return;
  const topics = {
    slides: {
      15: '圖左是銀行存款代幣，右邊是債券代幣。先找兩邊之間的交割箭頭。',
      17: '看柱狀圖最右兩欄。兩年都是 1 到 10 月的日均值，單位是億元。',
      18: '看專戶餘額如何分流。圖中沒有標出已轉成代幣的金額。',
      19: '先看買、賣、領三種合約。再讀演講詞第 9 頁，確認黃金代幣和提領憑證各交給誰。',
      22: '先看公私協力要訂哪些共同規則，再看下一頁第三項預期效益。'
    },
    speech: {
      4: '先讀原子性與款券交割，再看央行和商業銀行如何分工。',
      5: '看「貨幣的單一性」和準備金代幣的兩項功能。',
      6: '註 15 解釋聯合帳本如何容納不同架構。',
      7: '從銀行存款代幣互轉讀到跨機構交割試驗。',
      8: '找「同意試辦」與「部分」兩處用字，再看下一頁的客戶交易前提。',
      9: '正文分開寫申購和提領。註 16 到 19 跨至下一頁，分別談民眾等候和銀行對帳。',
      10: '找到第五節的治理規劃。營運和資安風險在本頁，流動性壓力接續到下一頁。',
      11: '看註 23 的資金壓力例子，以及公私協力的治理制度。'
    }
  };
  for (const a of document.querySelectorAll('a[data-doc][data-page]')) {
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      const { doc, page } = a.dataset;
      const topic = topics[doc]?.[page];
      if (!topic) return;
      const label = doc === 'slides' ? '簡報' : '演講詞';
      guide.querySelector('h3').textContent = label + '第 ' + page + ' 頁' +
        (doc === 'slides' ? '（頁腳 ' + (Number(page) - 1) + '）' : '');
      guide.querySelector('#ts-guide-topic').textContent = topic;
      guide.querySelector('#ts-guide-action').textContent = '在央行標題下選「' + label +
        '」。下載後打開檔案，在頁碼欄輸入 ' + page + '。';
      guide.showModal();
      e.preventDefault();
    });
  }
}

if (typeof document !== 'undefined') {
  setupSources();
  const root = document.getElementById('ts-ledger');
  if (root) initLedger(root);
}
