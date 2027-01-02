// contact-form-script.test.mjs — /contact/ 洽詢表單的內嵌程式必須能被瀏覽器解析。
// 2026-09-15～10-08 曾因提示文字的單引號字串裡直接換行，整段程式語法錯誤：送出攔截沒掛上，
// 表單（沒有 action）按送出只會重新整理頁面，訪客的洽詢全數沒送出去，且畫面看不出異常。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const src = readFileSync(fileURLToPath(new URL('../contact/index.html', import.meta.url)), 'utf8');

test('contact 頁每段內嵌 script 都能解析（Liquid 先換成占位）', () => {
  const blocks = [...src.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter((m) => !/json|speculationrules/.test(m[1]));
  assert.ok(blocks.length > 0, '找不到內嵌 script');
  for (const [, , body] of blocks) {
    const js = body.replace(/\{\{[\s\S]*?\}\}/g, 'x').replace(/\{%[\s\S]*?%\}/g, '');
    assert.doesNotThrow(() => new Function(js), js.slice(0, 80));
  }
});

test('送出攔截與成功事件都在', () => {
  assert.match(src, /form\.addEventListener\('submit'/);
  assert.match(src, /gtag\('event', 'contact_form_submit'/);
});

test('隱私說明和實際送出的內容一致，三張表單的說法相同', () => {
  const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
  const note = src.match(/<p class="contact-note">([\s\S]*?)<\/p>/)[1];
  // 兩個隱藏欄位：從哪一頁過來、最初從哪裡連到本站
  assert.match(src, /name="fi-text-from_page"[\s\S]*name="fi-text-source"/);
  assert.match(note, /從哪一頁點過來、最初從哪裡連到本站/);
  // 表單服務商文件寫明會自動記錄 IP、瀏覽器種類
  const service = '表單服務商 Forminit 負責轉寄，資料存放在歐盟（愛爾蘭），也會記下 IP 位址（看得出大概城市）和瀏覽器種類。';
  assert.ok(note.includes(service));
  for (const p of ['human-design/index.html', 'human-design/relationship/index.html']) assert.ok(read(p).includes(service), p);
});

test('每一種服務都有自己的開頭；兩種企業培訓和課程頁結尾的邀請一字不差', () => {
  const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
  const topics = JSON.parse(read('_data/contact_topics.json'));
  const byId = Object.fromEntries(topics.map(t => [t.id, t]));
  assert.deepEqual(topics.map(t => t.id), [
    'ai_agent_consulting', 'web3_consulting', 'technical', 'ai_workshop', 'agentic_engineering_training',
    'web3_training', 'ai_crypto_research', 'model_coaching', 'commission_photography', 'photography', 'press',
    'ai_visual_production', 'hd_report', 'reading', 'notify', 'general'
  ]);
  assert.match(src, /for topic in site\.data\.contact_topics/);
  for (const { id, label, title, lead, hint } of topics) {
    assert.ok(label, id);
    if (id === 'general') continue;
    if (id === 'notify') { assert.match(lead, /推出時我才會寄信/); assert.ok(hint); continue; } // 登記通知，不是洽詢，沒有回信時限
    assert.ok(title && title.length <= 16 && lead.includes('2 個工作天內回信'), id);
    assert.doesNotMatch(lead, /元|NT|報價單/, id);
    if (id !== 'technical') assert.ok(hint, id);
  }
  assert.ok(read('education/agentic-engineering/index.html').includes('來信' + byId.agentic_engineering_training.lead));
  assert.ok(read('education/crypto/enterprise.html').includes('來信' + byId.web3_training.lead));
});

test('不必自己開信箱：對外按鈕都連到表單，寄信只當備援；帶過來的主題和開頭都對得上', () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const files = execFileSync('git', ['ls-files', '*.html', '*.js'], { cwd: root, encoding: 'utf8' }).split('\n').filter((f) => f && !/^(docs|nft|assets\/vendor|tests|tools|\.)/.test(f));
  assert.ok(files.length > 100);
  const mail = [], links = [];
  for (const f of files) {
    const s = readFileSync(`${root}/${f}`, 'utf8');
    if (/href="mailto:/.test(s)) mail.push(f);
    for (const m of s.matchAll(/\/contact\/[^"\n]*?\?service=([a-z0-9_]+)&(?:amp;)?from=([a-z0-9_]+)/g)) links.push([f, m[1], m[2]]);
  }
  // 這幾頁的信箱是「也可以寫信」的備援，旁邊都有表單
  assert.deepEqual(mail.sort(), ['_includes/contact-fallback.html', '_includes/footer.html', 'contact/index.html', 'education/modeling/second-shot/index.html',
    'human-design/index.html', 'human-design/relationship/index.html', 'story/index.html']);
  const json = (p) => JSON.parse(readFileSync(`${root}/${p}`, 'utf8'));
  const ids = new Set(json('_data/contact_topics.json').map((t) => t.id)), briefs = json('_data/contact_briefs.json');
  for (const [f, service] of links) assert.ok(ids.has(service), `${f} ${service}`);
  const from = new Set(links.map((l) => l[2]));
  for (const k of Object.keys(briefs)) assert.ok(from.has(k), `沒有按鈕用到 ${k}`);
  for (const [f, service, pos] of links) if (service === 'notify') assert.ok(briefs[pos], `${f} ${pos} 要先寫好登記哪一項`);
  // 工具把結果存在哪一格，洽詢頁就要認得哪一格
  for (const [f, key] of [['tarot/tarot-ui', 'tarot_tool'], ['iching/iching-ui', 'iching_tool'], ['numerology/numerology-ui', 'numerology_tool']]) {
    assert.ok(readFileSync(`${root}/assets/js/${f}.js`, 'utf8').includes(`saveBrief('${key}'`), key);
    assert.ok(from.has(key), key);
  }
});
