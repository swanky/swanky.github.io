import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tryCharge, checkPayee, refund} from '../assets/js/agent-lab.js';
import {preparePages, findPages} from '../assets/js/site-finder.js';

test('付款演練將用途和額度分開，查詢到第三次及切換權限都不得超支', () => {
  for (const allowed of [false, true]) {
    for (const spent of [0,1,2]) {
      assert.equal(tryCharge(allowed, 'deposit', spent)[0], spent);
      assert.equal(tryCharge(allowed, 'balance', spent)[0], spent);
      assert.equal(tryCharge(allowed, 'lookup', spent)[0], allowed ? Math.min(2,spent+1) : spent);
    }
  }
  const [paid] = tryCharge(true, 'lookup', 1);
  const [held] = tryCharge(false, 'lookup', paid);
  assert.equal(tryCharge(true, 'lookup', held)[0], 2);
});

test('舊名冊、舊報價均擋下，委託代收跟直接收款各看本單約定', () => {
  for (const book of ['A','B']) for (const quote of ['A','B']) for (const expected of ['A','B']) {
    assert.equal(checkPayee(book,quote,expected).startsWith('先停'), book === 'A' || quote !== expected);
  }
  assert.match(checkPayee('B','A','A'),/代收/);
});

test('微量日報、雙方停拍和缺證據會有三種結果', () => {
  assert.equal(refund('station',true),refund('station',false));
  assert.match(refund('station',true),/不退/);
  assert.match(refund('both',true),/辦理退款/);
  assert.match(refund('both',false),/複核/);
});

test('全站搜尋保留舊索引，辨認別名、連寫和問號，區分兩種 Token', () => {
  const ai = '/education/ai/wiki/';
  const token = '/education/crypto/wiki/token/';
  const pages = preparePages([
    ['/old/','舊頁面'],[ai+'#token','Token（AI 用量）｜AI 知識庫',['Token','AI Token']],
    [token,'代幣（Web3 Token）｜Web3 知識庫',['Token','Web3 Token','代幣']],
    [ai+'context/','聊久了它變笨？',['忘了前面','交接','Context window']],
    [ai+'#context-window','Context window｜AI 知識庫',['Context window','上下文視窗']],
    [ai+'skill-trigger/','Skill 沒被用上？',['為什麼沒觸發']],
    [ai+'retry/','追問三次還是不對？',['一直答錯']]
  ]);
  const first = q => findPages(pages,q)[0]?.path;
  assert.equal(first('舊頁面'), '/old/');
  for (const q of ['聊久了它變笨','忘了前面？','交接']) assert.equal(first(q),ai+'context/');
  assert.equal(first('ＳＫＩＬＬ沒被用上?'),ai+'skill-trigger/');
  assert.equal(first('一直答錯'),ai+'retry/');
  assert.equal(first('Context window'),ai+'#context-window');
  assert.equal(first('AI Token'),ai+'#token');
  assert.equal(first('Web3 Token'),token);
  assert.deepEqual(new Set(findPages(pages,'token').map(p=>p.path)),new Set([token,ai+'#token']));
  assert.deepEqual(findPages(pages,'？'),[]);
});

test('六個決定都可直達，每一幕有選擇、原因、帶走的原則與延伸閱讀', () => {
  const read = rel => readFileSync(new URL('../'+rel,import.meta.url),'utf8');
  const source = read('_data/agent_lab.yml');
  const exercises = read('_includes/agent-lab-cases.html');
  const acts = source.split(/^- id: /m).slice(1);
  assert.equal(acts.length,6);
  for (const act of acts) {
    const id = act.split(/\s/)[0];
    assert.ok(exercises.includes("when '" + id + "'"));
    assert.equal(act.match(/^    - \[/gm)?.length,3);
    assert.match(act,/answer: [012]/);
    assert.match(act,/rule: .+/);
    assert.match(act,/read: \[\[/);
  }
});
