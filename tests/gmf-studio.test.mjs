import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {question, compare} from '../assets/js/gmf-studio.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const services = JSON.parse(read('_data/gmf_studio.json'))
const slug = 'gmf-studio'
const source = read('_posts/2026-12-19-gmf-studio.md')
const url = 'https://gmf.betterazalea.chatgpt.site'
const oldUrl = 'https://gmf-agent-studio.betterazalea.chatgpt.site'
const option = row => ({
  value: row.sku, textContent: row.title,
  dataset: { sample: row.sample, price: String(row.price), results: row.results.join(',') }
})

test('GMF 調查本文與 27 筆匿名詢價的下載資料逐筆相符', () => {
  const [header, ...rows] = read('assets/technical/gmf-studio/quotes.csv').trim().split(/\r?\n/)
  assert.equal(header, 'sku,budgetCents,priceCents,decision,chargedCents,createdOrder,httpStatus,url')
  assert.equal(new Set(services.map(row => row.sku)).size, 9)
  assert.equal(rows.length, 27)
  const counts = {}
  for (const item of services) {
    for (const delta of [-1, 0, 1]) {
      const q = question(option(item),delta)
      const decision = delta < 0 ? 'over_budget' :
        ['instant','policy','brief'].includes(q.sku) ? 'eligible_for_sandbox' : 'human_required'
      assert.equal(q.decision, decision)
      assert.equal(q.url, url + '/api/v1/demo?sku=' + item.sku + '&budget=' + (item.price+delta))
      assert.ok(rows.includes([q.sku,q.budget,q.price,q.decision,0,'False',200,q.url.replace(url, oldUrl)].join(',')))
      counts[q.decision] = (counts[q.decision] || 0) + 1
    }
  }
  assert.deepEqual(counts,{over_budget:9,eligible_for_sandbox:6,human_required:12})
})

const q = question(option(services[0]),0)
const ok = {
  sku: 'policy', title: q.title, sandbox: true, readOnly: true, chargedCents: 0, createdOrder: false,
  budgetCents: 150, priceCents: 150, decision: 'eligible_for_sandbox', preview: q.sample, url: url+'/#policy'
}

test('GMF 正確答案與舊紀錄比對，改價、改判斷或換樣本會提示', () => {
  assert.equal(compare(ok,q).same,true)
  for (const fields of [{priceCents:155},{decision:'over_budget'},{preview:'新內容'},{title:'其他版本'}]) {
    assert.equal(compare({...ok,...fields},q).same,false)
  }
})

test('GMF 換址後，新舊網址的商品連結都認得，其他網址不收', () => {
  for (const origin of [url, oldUrl]) assert.equal(compare({...ok, url: origin+'/#policy'},q).same,true)
  for (const bad of [oldUrl+'/#accept', oldUrl+'.example.org/#policy', 'http://gmf.betterazalea.chatgpt.site/#policy']) {
    assert.throws(() => compare({...ok, url: bad},q))
  }
  for (const path of ['_posts/2026-12-19-gmf-studio.md','_includes/gmf-studio/quote.html',
    '_includes/gmf-studio/voices.html','_data/atlas_picks.json']) {
    assert.ok(!read(path).includes(oldUrl), path + ' 還有舊網址')
  }
})

test('GMF 無法確認安全條件、查到別筆或回傳其他網址時停止', () => {
  for (const fields of [{sku:'accept'}, {budgetCents:149}, {readOnly:undefined}, {sandbox:false},
    {priceCents:1.5}, {decision:'approved'}, {createdOrder:true}, {chargedCents:1},
    {preview:''}, {url:'https://example.org/#policy'}]) {
    assert.throws(() => compare({...ok,...fields},q))
  }
  assert.throws(() => compare(null,q))
})

test('GMF 文內的來源編號與參考資料一一對應，入口沿用文章資訊', () => {
  const cited = [...new Set(Array.from(source.matchAll(/href="#gmf-ref-(\d+)"/g), m => m[1]))]
  const sources = Array.from(source.matchAll(/id="gmf-ref-(\d+)" href=/g), m => m[1])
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
  assert.ok(group.includes('actor={{ voice.actor }}&amp;topic=payment'))
  assert.ok(group.includes('voice.line | escape'))
  const item = services.find(row => row.sku === 'accept')
  const q = question(option(item), 0)
  assert.equal(q.decision, 'human_required')
  assert.ok(group.includes(q.decision))
  assert.ok(group.includes(q.url.replaceAll('&', '&amp;')))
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
