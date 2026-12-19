// 在 GMF-Sandbox-Kit 的 kit 目錄執行 node receipt-check.mjs（Node.js 24）。
// 僅使用同目錄的模擬程式及記憶體資料庫。不發出網路請求，不寫回檔案。
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import { guestRoute } from './guest.mjs'
import { buySandbox } from './portable.mjs'
import { products } from './products.mjs'

const sqlite = new DatabaseSync(':memory:')
sqlite.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'))
// 沿用 start.mjs 所需的資料庫介面。訪客帳本只留在本次測試的記憶體中。
const db = {
  prepare(sql) {
    const stmt = sqlite.prepare(sql)
    return { bind: (...args) => ({
      first: () => stmt.get(...args), run: () => stmt.run(...args),
      all: () => ({ results: stmt.all(...args) })
    }) }
  },
  batch(queries) {
    sqlite.exec('BEGIN')
    try {
      const result = queries.map(q => q.run())
      sqlite.exec('COMMIT')
      return result
    } catch (error) {
      sqlite.exec('ROLLBACK')
      throw error
    }
  }
}
const origin = 'https://local.invalid'
const guestKey = randomBytes(32).toString('hex')
const call = (url, init) => guestRoute(db, new Request(url, init))
const lookup = (url, key) => call(url, { headers: { 'X-GMF-Guest': key } })
const id = randomUUID()
const at = origin + '/api/v1/orders'
const get = async url => {
  const response = await lookup(url, guestKey)
  assert.equal(response.status, 200)
  return response.json()
}
const file = products.find(p => p.sku === 'policy').contents.files[0]
assert.equal(file.name, 'preview.md')
const original = file.content
const digest = text => createHash('sha256').update(text, 'utf8').digest('hex')
const trace = []
try {
  // 買方讀不到第一次成功回應。測試端另留一份，最後才能核對。
  let witness
  async function dropSuccess(url, init) {
    const response = await call(url, init)
    trace.push(response.status)
    if (response.status === 402) {
      const quoted = await lookup(at + '/' + id, guestKey)
      assert.equal(quoted.status, 404)
      console.log('原帳本，只有報價時查單', quoted.status)
    }
    if (response.status === 200) {
      witness = await response.json()
      throw Error('丟棄第一次成功回應')
    }
    return response
  }
  const intent = { origin, id, guestKey, sku: 'policy', budget: 150 }
  await assert.rejects(buySandbox({ ...intent, request: dropSuccess }),
    error => error.cause?.message === '丟棄第一次成功回應')
  assert.deepEqual(trace, [402, 200])
  // 用兩份新建的本機測試帳本比較同一筆查詢，全程不顯示憑證。
  const query = at + '/' + id
  const other = await lookup(query, randomBytes(32).toString('hex'))
  assert.equal(other.status, 404)
  const recovered = await lookup(query, guestKey)
  assert.equal(recovered.status, 200)
  const before = await recovered.json()
  const replay = await buySandbox({ ...intent, request: call })
  assert.equal(replay.replay, true)
  assert.deepEqual(before.delivery, witness.delivery)
  assert.deepEqual(replay.delivery, witness.delivery)
  // 唯一改動是記憶體中的樣本多了一行。這是改版假設，不是線上觀測。
  file.content += '\n第二版'
  const after = await get(at + '/' + id)
  const ledger = await get(at)
  assert.equal(ledger.orders.length, 1)
  assert.equal(ledger.spent, 150)
  assert.ok(witness.order.receipt)
  for (const item of [before, replay, after]) {
    assert.equal(item.order.id, id)
    assert.equal(item.order.receipt, witness.order.receipt)
  }
  const hashOf = item => digest(item.delivery.files[0].content)
  console.log('HTTP', trace.join(' / '), '→ 買方未收到成功回應')
  console.log('同一單號，另一份訪客帳本', other.status, '原帳本', recovered.status)
  console.log('原單查詢、同單重送、更新樣本後原單查詢，收據均相同')
  console.log('訂單數', ledger.orders.length, '模擬支出（分）', ledger.spent)
  console.log('原版', hashOf(witness))
  console.log('重送', hashOf(replay))
  console.log('更新', hashOf(after))
  console.log('更新後與原版相同', hashOf(after) === hashOf(witness))
} finally {
  file.content = original
  sqlite.close()
}
