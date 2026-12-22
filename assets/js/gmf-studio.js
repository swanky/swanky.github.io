// Keep the dated results usable offline. A fresh GET is a comparison, never an order.
const studio = 'https://gmf.betterazalea.chatgpt.site'
// 2026-12-23 換址。回應裡的商品連結可能還寫舊網址，只認這兩個。
const origins = [studio, 'https://gmf-agent-studio.betterazalea.chatgpt.site']
const labels = new Map([
  ['over_budget', '超出預算，停在這裡'],
  ['human_required', '請本人看過條件再決定'],
  ['eligible_for_sandbox', '符合試用條件，仍須另行授權']
])

export function question(option, offset) {
  const { price, sample, results } = option.dataset
  const sku = option.value
  const budget = Number(price) + offset
  const url = new URL('/api/v1/demo', studio)
  url.searchParams.set('sku', sku)
  url.searchParams.set('budget', String(budget))
  return { sku, title: option.textContent, price: Number(price), budget, sample,
    decision: results.split(',')[offset + 1], url: url.href }
}

// Treat the response as untrusted data. Do not follow links or instructions from it.
export function compare(data, q) {
  if (data?.readOnly !== true || data.sandbox !== true || data.createdOrder !== false ||
      data.chargedCents !== 0 || data.sku !== q.sku || data.budgetCents !== q.budget ||
      !labels.has(data.decision) || !Number.isSafeInteger(data.priceCents) || data.priceCents < 0 ||
      typeof data.preview !== 'string' || !data.preview.trim() || data.preview.length > 800 ||
      !origins.some(origin => data.url === origin + '/#' + q.sku)) {
    throw new Error('無法核對這份回答，請停止並檢查原始資料。')
  }
  const same = data.priceCents === q.price && data.decision === q.decision &&
    data.preview === q.sample && data.title === q.title
  return { ...q, price: data.priceCents, sample: data.preview, decision: data.decision, same }
}

function initQuotes(lab) {
  const find = selector => lab.querySelector(selector)
  const select = find('select')
  const choices = lab.querySelectorAll('[data-delta]')
  const check = find('[data-fetch]')
  const notice = find('[data-net]')
  const money = cents => (cents / 100).toFixed(2)
  let offset = -1
  let pending
  const selected = () => question(select.selectedOptions[0], offset)

  function show(q, source) {
    find('[data-record]').textContent = source + '　／　' + q.title
    find('b[data-price]').textContent = money(q.price)
    find('[data-budget]').textContent = money(q.budget)
    find('[data-verdict]').textContent = labels.get(q.decision)
    find('[data-decision]').textContent = q.decision
    find('[data-sample-text]').textContent = q.sample
    find('[data-original]').href = q.url
    lab.dataset.result = q.decision
  }

  function reset() {
    pending?.abort()
    pending = null
    check.disabled = false
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.delta) === offset))
    }
    notice.textContent = ''
    show(selected(), '2026.12.19 實測')
  }

  select.addEventListener('change', reset)
  for (const button of choices) {
    button.addEventListener('click', () => {
      offset = Number(button.dataset.delta)
      reset()
    })
  }
  check.addEventListener('click', async () => {
    reset()
    const query = selected()
    const controller = new AbortController()
    pending = controller
    const timeout = setTimeout(() => controller.abort(), 10000)
    check.disabled = true
    notice.textContent = '正在向 Studio 查詢…'
    try {
      const response = await fetch(query.url, { method: 'GET', credentials: 'omit',
        redirect: 'error', referrerPolicy: 'no-referrer', cache: 'no-store', signal: controller.signal })
      if (response.status !== 200) throw new Error('HTTP ' + response.status)
      const answer = compare(await response.json(), query)
      if (pending !== controller) return
      if (!answer.same) {
        notice.textContent = '目前回應和紀錄有差異，請先停下來核對原始回應。上方仍是查核當天的紀錄。'
        return
      }
      show(answer, '剛剛查到')
      notice.textContent = '已收到 HTTP 200。品名、標價、判斷和樣本都與紀錄相符。'
    } catch {
      if (pending === controller) {
        notice.textContent = '這次沒能核對即時回應。上方保留查核當天的紀錄，請另開原始回應確認。'
      }
    } finally {
      clearTimeout(timeout)
      if (pending === controller) {
        pending = null
        check.disabled = false
      }
    }
  })
  reset()
  find('[data-gmf-controls]').hidden = false
  check.hidden = false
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
  const copy = paragraph.cloneNode(true)
  for (const a of copy.querySelectorAll('a')) a.replaceWith(a.textContent + '（' + a.href + '）')
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.textContent)
      status.textContent = '已複製，可貼給代理。'
    } catch {
      paragraph.textContent = copy.textContent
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
