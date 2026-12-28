import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {question} from '../assets/js/gmf-studio.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const services = JSON.parse(read('_data/gmf_studio.json'))
const slug = 'gmf-studio'
const source = read('_posts/2026-12-19-gmf-studio.md')
const option = row => ({
  value: row.sku, textContent: row.title,
  dataset: { sample: row.sample, price: String(row.price), results: row.results.join(',') }
})

test('GMF 調查本文與 27 筆匿名詢價的下載資料逐筆相符', () => {
  const [header, ...rows] = read('assets/technical/gmf-studio/quotes.csv').trim().split(/\r?\n/)
  assert.equal(header, 'sku,budgetCents,priceCents,decision,chargedCents,createdOrder,httpStatus')
  assert.equal(new Set(services.map(row => row.sku)).size, 9)
  assert.equal(rows.length, 27)
  const counts = {}
  for (const item of services) {
    for (const delta of [-1, 0, 1]) {
      const q = question(option(item),delta)
      const decision = delta < 0 ? 'over_budget' :
        ['instant','policy','brief'].includes(q.sku) ? 'eligible_for_sandbox' : 'human_required'
      assert.equal(q.decision, decision)
      assert.ok(rows.includes([q.sku,q.budget,q.price,q.decision,0,'False',200].join(',')))
      counts[q.decision] = (counts[q.decision] || 0) + 1
    }
  }
  assert.deepEqual(counts,{over_budget:9,eligible_for_sandbox:6,human_required:12})
})

test('GMF 歷史教材不依賴外站或即時詢價', () => {
  const js = read('assets/js/gmf-studio.js')
  for (const text of [source, js, read('_includes/gmf-studio/quote.html'), read('_includes/gmf-studio/voices.html'),
    read('assets/technical/gmf-studio/quotes.csv')]) {
    assert.doesNotMatch(text, /chatgpt\.site|data-fetch|data-original|fetch\(/)
  }
  assert.match(source, /加測程式無法單獨執行/)
  assert.match(source, /budgetCents 是 149/)
})

test('GMF 文內的來源編號與參考資料一一對應，入口沿用文章資訊', () => {
  const cited = [...new Set(Array.from(source.matchAll(/href="#gmf-ref-(\d+)"/g), m => m[1]))]
  const sources = Array.from(source.matchAll(/id="gmf-ref-(\d+)"/g), m => m[1])
  assert.deepEqual(cited,sources)
  assert.equal(sources.length,26)
  for (const hub of ['education/crypto/index.html','technical/agentic-engineering/index.html']) {
    assert.ok(read(hub).includes('      - '+slug+'\n') || read(hub).includes('      - '+slug+'\r\n'))
  }
  const description = source.match(/^description: "(.+)"$/m)[1]
  const title = source.match(/^title: "(.+)"$/m)[1]
  assert.ok(read('llms.txt').includes(`- [${title}](https://swanky.github.io/technical/${slug}/): ${description}`))
  for (const name of ['gmf-studio','gmf-studio-card']) {
    assert.equal(readFileSync(new URL('../assets/img/linkedin/'+name+'.jpg',import.meta.url)).readUInt16BE(),0xffd8)
  }
})

test('分身的台詞各自標明來源，三人比較同一筆足額試算', () => {
  const group = read('_includes/gmf-studio/voices.html')
  const voices = [...source.matchAll(/^  - actor: (\w+)\r?\n    name: (.+)\r?\n    line: "(.+)"$/gm)]
  assert.deepEqual(voices.map(match => match[1]), ['swanky', 'bunny', 'hermia'])
  assert.equal(new Set(voices.map(match => match[3])).size, voices.length)
  assert.ok(group.includes('2026 年 12 月 19 日的角色回應'))
  assert.ok(group.includes('voice.line | escape'))
  const item = services.find(row => row.sku === 'accept')
  const q = question(option(item), 0)
  assert.equal(q.decision, 'human_required')
  assert.ok(group.includes(q.decision))
  assert.ok(source.includes('{% include gmf-studio/voices.html %}'))
  assert.ok(source.includes('{#voices}'))
})

test('查單練習沿用原帳本與單號，下載程式和示範結果一致', () => {
  const panel = read('_includes/gmf-studio/receipt.html')
  const replay = read('assets/technical/gmf-studio/receipt-check.mjs')
  const script = read('assets/js/gmf-studio.js')
  assert.ok(replay.includes("from './guest.mjs'"))
  assert.ok(replay.includes('assert.equal(quoted.status, 404)'))
  assert.ok(replay.includes('assert.equal(other.status, 404)'))
  assert.ok(replay.includes('assert.equal(recovered.status, 200)'))
  assert.ok(!replay.includes('fetch('))
  const digests = [...panel.matchAll(/<code>([a-f0-9]{8})<\/code>/g)].map(m => m[1])
  assert.equal(digests.length, 3)
  assert.equal(digests[0], digests[1])
  assert.notEqual(digests[0], digests[2])
  for (const hash of digests) assert.ok(source.includes(hash))
  for (const move of ['lookup', 'another', 'repeat', 'new']) {
    assert.ok(panel.includes('data-move="' + move + '"'))
    assert.ok(script.includes(move + ': '))
  }
})
