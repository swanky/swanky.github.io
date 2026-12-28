const labels = new Map([
  ['over_budget', '超出預算，停在這裡'],
  ['human_required', '請本人看過條件再決定'],
  ['eligible_for_sandbox', '符合試用條件，仍須另行授權']
])

export function question(option, offset) {
  const { price, sample, results } = option.dataset
  const sku = option.value
  const budget = Number(price) + offset
  return { sku, title: option.textContent, price: Number(price), budget, sample,
    decision: results.split(',')[offset + 1] }
}

function initQuotes(lab) {
  const find = selector => lab.querySelector(selector)
  const select = find('select')
  const choices = lab.querySelectorAll('[data-delta]')
  const money = cents => (cents / 100).toFixed(2)
  let offset = -1
  const selected = () => question(select.selectedOptions[0], offset)

  function show(q, source) {
    find('[data-record]').textContent = source + '　／　' + q.title
    find('b[data-price]').textContent = money(q.price)
    find('[data-budget]').textContent = money(q.budget)
    find('[data-verdict]').textContent = labels.get(q.decision)
    find('[data-decision]').textContent = q.decision
    find('[data-sample-text]').textContent = q.sample
    lab.dataset.result = q.decision
  }

  function reset() {
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.delta) === offset))
    }
    show(selected(), '2026.12.19 實測')
  }

  select.addEventListener('change', reset)
  for (const button of choices) {
    button.addEventListener('click', () => {
      offset = Number(button.dataset.delta)
      reset()
    })
  }
  reset()
  find('[data-gmf-controls]').hidden = false
}

function initReceipt(panel) {
  const lines = {
    lookup: '原帳本回傳 200。這筆已記 1.50，收據和檔案都對得上，不必再買。',
    another: '另一份訪客帳本回傳 404。原訂單仍在原帳本裡，先回原瀏覽器核對，別用新單號重買。',
    repeat: '這輪同編號、同條件重送，收據相同，也沒多扣。先查原單，才知道是否需要重送。',
    new: '換號可能被當成另一筆購買。原單已經記帳，我會先查原單。這個選項只做推演。'
  }
  const buttons = panel.querySelectorAll('[data-move]')
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const b of buttons) b.setAttribute('aria-pressed', String(button === b))
      panel.querySelector('[data-feedback]').textContent = lines[button.dataset.move]
    })
  }
  panel.querySelector('.gmf-choices').hidden = false
}

function initCopy(button) {
  const paragraph = document.querySelector('#gmf-instruction')
  const status = document.querySelector('[data-gmf-copied]')
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(paragraph.textContent)
      status.textContent = '已複製，可貼給代理。'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(paragraph)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = '已選好文字，請手動複製。'
    }
  })
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-gmf-lab]').forEach(initQuotes)
  document.querySelectorAll('.gmf-receipt').forEach(initReceipt)
  document.querySelectorAll('[data-gmf-copy]').forEach(initCopy)
}
