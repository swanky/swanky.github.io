// 謄錄錯字的更正：清單、原文檔、頁面三邊要一致；來源的排版代碼和打不出來的字不能再混進正文
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { applyEdition, correctChapter, replaceOnce, shiftNote, shownPairs } from '../tools/apply_text_corrections.mjs';
import { parseFrontMatter } from '../tools/validate_content.mjs';

const editions = readdirSync('content').flatMap((b) => readdirSync(`content/${b}/editions`)
  .map((e) => ({ b, e, dir: `content/${b}/editions/${e}` }))).filter(({ dir }) => existsSync(`${dir}/chapter_index.json`));
const paragraphs = (t) => t.replace(/\r\n/g, '\n').split(/\n\s*\n/).filter((p) => p.trim());

test('更正只換指定的片段，段落編號不變，批語跟著移位', () => {
  assert.throws(() => replaceOnce('甲甲', '甲', '乙'), /出現 2 次/);
  const { text, moved } = correctChapter('第一回\n\n古語雲：好。\n\n乙。\n', [[2, '古語雲', '古語云', '轉字錯誤']]);
  assert.equal(text, '第一回\n\n古語云：好。\n\n乙。\n');
  assert.deepEqual(moved.map((m) => [m.para, m.delta]), [[2, 0]]);
  assert.throws(() => correctChapter('第一回\n\n甲。\n\n乙。\n', [[2, '甲。', '', '後人按語']]), /段落編號會跟著跑掉/);
  const fixes = [[2, '按：某。', '', '後人按語']];
  const cut = correctChapter('第一回\n\n按：某。正文在此。\n', fixes);
  assert.deepEqual(shiftNote({ para: 2, offset: 6, anchor: '正文' }, cut.moved, fixes), { para: 2, offset: 2, anchor: '正文' });
});

test('頁尾的對照：左邊是來源的字，右邊是現在的字，兩處離得近也不會列出改到一半的樣子', () => {
  // 第二條的「原文」已經帶著第一條改好的「乙」；直接照清單列，讀者會看到來源沒有的「乙丙丁」
  // （例子用甲乙丙丁，不用書裡的句子，引文同步工具才不會把故意寫錯的字改掉）
  const fixes = [[2, '甲己丙', '甲乙丙', '錯字'], [2, '乙丙丁', '乙丙戊', '錯字'], [3, '子子丑', '子丑', '衍字'], [3, '寅辰', '寅卯辰', '漏字'], [3, '丑。', '丑，', '標點']];
  const { text } = correctChapter('第一回\n\n甲己丙丁：好。\n\n一子子丑。二寅辰。\n', fixes);
  assert.equal(text, '第一回\n\n甲乙丙戊：好。\n\n一子丑，二寅卯辰。\n');
  assert.deepEqual(shownPairs(text, fixes, (f) => f[3] !== '標點'), [
    ['甲己丙丁', '甲乙丙戊', '錯字', 2], ['子子丑', '子丑', '衍字', 1], ['寅辰', '寅卯辰', '漏字', 1]]);
  // 同一句出現兩次時，更正後的片段也有兩處，退錯地方要能換一處再試
  const twice = [[2, '甲曰：「愿往。」', '甲曰：「願往。」', '殘留簡體'], [2, '愿往', '願往', '殘留簡體']];
  const done = correctChapter('第一回\n\n甲曰：「愿往。」乙曰：「愿往。」\n', twice).text;
  assert.deepEqual(shownPairs(done, twice).map((r) => r.slice(0, 2)), [['甲曰：「愿往。」', '甲曰：「願往。」'], ['愿往', '願往']]);
});

test('每一份更正清單都已套用，且每一條都寫了原因', () => {
  const lists = editions.filter(({ dir }) => existsSync(`${dir}/corrections.json`));
  assert.ok(lists.length >= 9);
  for (const { b, e, dir } of lists) {
    const r = applyEdition(b, e, { check: true });
    assert.equal(r.changed, 0, `${b}/${e} 還有 ${r.changed} 回沒套用`);
    const list = JSON.parse(readFileSync(`${dir}/corrections.json`, 'utf8'));
    const index = JSON.parse(readFileSync(`${dir}/chapter_index.json`, 'utf8'));
    for (const [pad, { fixes, text_sha256: sha }] of Object.entries(list.chapters)) {
      assert.equal(index.find((x) => x.chapter === Number(pad)).text_sha256, sha, `${b}/${e} ${pad}`);
      const paras = paragraphs(readFileSync(`${dir}/chapters/${pad}.txt`, 'utf8'));
      for (const [para, from, to, kind] of fixes) {
        assert.ok(list.kinds[kind], `${b}/${e} ${pad} 的類別「${kind}」沒有說明`);
        assert.notEqual(from, to);
        assert.ok(para >= 1 && para <= paras.length + 1, `${b}/${e} ${pad} 段號 ${para}`);
      }
      // 頁尾列給讀者看的更正，處數要和清單相同
      const { data } = parseFrontMatter(readFileSync(`_books/${b}-${e}-${pad}.html`, 'utf8'));
      const words = fixes.filter((f) => f[3] !== '標點').length;
      // 同一個字改很多次會併成一列，第四欄是處數
      const rows = words ? JSON.parse(data.corrections) : [];
      assert.equal(rows.reduce((n, r) => n + (r[3] || 1), 0), words, `${b}/${e} ${pad}`);
      // 「改成」那一欄一定是站上現在的字
      const page = paras.map((p) => p.replace(/\s+/g, ' ').trim()).join('\n');
      for (const [from, to] of rows) {
        assert.notEqual(from, to, `${b}/${e} ${pad} 改了又改回去`);
        for (const part of to.split('……')) assert.ok(page.includes(part), `${b}/${e} ${pad} 找不到「${to}」`);
      }
      assert.equal(Number(data.corrections_total ?? rows.length), words, `${b}/${e} ${pad}`);
      assert.equal(data.punctuation_fixes ?? 0, fixes.length - words, `${b}/${e} ${pad}`);
    }
  }
});

// 來源頁本來就空著的字：封神第 20 回是電腦沒有的字（左典右頁）；庚辰本三處照來源留空；〈任氏傳〉是《太平廣記》原書缺字
const GAPS = new Set(['liaozhai/wikisource 332', 'tang-chuanqi/wikisource 003']);

test('正文沒有排版代碼、缺字說明、亂碼與現代整理者的話', () => {
  const bad = [
    [/[A-Za-z]{2,}=|\dem|\dpx\||zh:|[{}<>[\]|]/, '排版代碼'], [/[\u4e00-\u9fff]\?|\?[\u4e00-\u9fff]/, '用問號代替的字'],
    [/[\ue000-\uf8ff★]/, '亂碼或缺字說明'], [/[\u3100-\u312f]/, '注音符號'],
    [/註\s*：|字旁[\u3400-\u9fff]。|[（(]\s*[左上][^）)]{1,8}[右下]/, '缺字說明'],
    [/校者[註注]|[（(]按：|Project Gutenberg|正文到此為止/, '整理者的話'],
  ];
  const found = [];
  for (const { b, e, dir } of editions) {
    for (const f of readdirSync(`${dir}/chapters`)) {
      const pad = f.slice(0, 3);
      // 整理者按語照原位保留的段落（.bk-source-note）不是小說正文，另外標示，不在此檢查
      const notes = new Set([...readFileSync(`_books/${b}-${e}-${pad}.html`, 'utf8')
        .matchAll(/<div class="bk-source-note"[^>]*>\s*(?:<!--[\s\S]*?<!-- annotations:end -->\s*)?<p id="p-\d{3}-(\d{4})"/g)].map((m) => Number(m[1])));
      paragraphs(readFileSync(`${dir}/chapters/${f}`, 'utf8')).forEach((p, i) => {
        if (notes.has(i + 1)) return;
        for (const [re, name] of bad) {
          const m = re.exec(p);
          if (m) found.push(`${b}/${e} ${pad} 第 ${i + 1} 段有${name}：${p.slice(Math.max(0, m.index - 12), m.index + 12)}`);
        }
        for (const m of p.matchAll(/□/g)) if (!GAPS.has(`${b}/${e} ${pad}`)) found.push(`${b}/${e} ${pad} 第 ${i + 1} 段有打不出來的字：${p.slice(m.index - 8, m.index + 8)}`);
      });
    }
  }
  assert.deepEqual(found, []);
});

// 簡體的「斗」「仆」各對兩個正體字，整批換很容易換過頭（2026-12-25 差點把「仰山斗」改成「仰山鬥」）
test('量米的斗、北斗、斗室沒有寫成鬥，跌倒的仆沒有寫成僕', () => {
  const bad = /[升北星山觔筋熨漏]鬥|鬥[室米酒粟大膽]|(?<!吾|我|小|老|二|兩|三|四|家|童|婢|奴|喚|命|令|呼)僕地|[驚顛僵蹶昏]僕|僕倒/;
  const found = [];
  for (const { b, e, dir } of editions) {
    for (const f of readdirSync(join(dir, 'chapters'))) {
      const t = readFileSync(join(dir, 'chapters', f), 'utf8');
      for (const m of t.matchAll(new RegExp(bad, 'g'))) found.push(`${b}/${e} ${f.slice(0, 3)}：${t.slice(Math.max(0, m.index - 8), m.index + 8).replace(/\s+/g, ' ')}`);
    }
  }
  assert.deepEqual(found, []);
});

// 每一條都是 2026-12-25 用簡繁詞庫掃出來、真的在站上出現過的轉錯字
test('一個簡體字對兩個以上正體字的常見轉錯，沒有回來', () => {
  // 用碼位寫，原文同步工具才不會把這裡的錯字也「改對」；依序是：皇（後）、鐘（繇）、五（採）、馬革（裏）屍等
  const bad = /\u7687\u5f8c|\u5442\u5f8c|\u9418\u7e47|\u9418\u9997|\u9f8d\u9418|\u9418\u611b\u6975|\u9418\u9748\u6bd3|\u9418\u60c5\u5927\u58eb|\u4e94\u63a1|\u559d\u63a1|\u99ac\u9769\u88cf\u5c4d|\u8a69\u96f2：|\u66f8\u96f2：|\u4f46\u96f2：|\u5f80\u8907|\u4e0d\u8907\u4f86|\u6012\u767c\u6c96\u51a0|\u7d71\u79a6|\u5169\u9b25|\u676f\u5e79|\u559d\u5e79|\u66ec\u5e79|\u53c8\u4e7e\u9019|\u8239\u96bb\u9867\u6416|\u8239\u96bb\u6709\u516d|\u8d64\u9aef，\u7d05\u767c|\u982d\u5305\u88cf|\u500b\u5305\u88cf|\u53d6\u4e86\u5305\u88cf|\u4e0a\u5305\u88cf，/;
  const found = [];
  for (const { b, e, dir } of editions) {
    for (const f of readdirSync(join(dir, 'chapters'))) {
      const t = readFileSync(join(dir, 'chapters', f), 'utf8');
      for (const m of t.matchAll(new RegExp(bad, 'g'))) found.push(`${b}/${e} ${f.slice(0, 3)}：${t.slice(Math.max(0, m.index - 8), m.index + 8).replace(/\s+/g, ' ')}`);
    }
  }
  assert.deepEqual(found, []);
});

// 2026-12-25 拿刻本辨識稿和另一份謄本逐字對照時抓到的：人名、地名打錯，漏字，詞被換成電腦用語
test('對過刻本才改好的人名、地名和詞，沒有回來', () => {
  // 碼位寫法同上；依序是：妲（已）、朝（延）、赤（免）、（彭）玘的三種錯法、（薜）霸、運算（元）、（樂）山泊、（睹）坊、臧（歧）、牛（市）衣、南宮（造）、（榻）戩、（當時／武當）聖母等
  const bad = /\u59b2\u5df2|\u671d\u5ef6|\u671d\u9077|\u8d64\u514d|\u6797\u92b6|\u5f6d\u572f|\u5f6d\u572e|\u5f6d\u5c7a|\u859c\u9738|\u859c\u6c38|\u6590\u5ba3|\u904b\u7b97\u5143|\u5c0f\u9ebc\u5152|\u4e00\u5e79\u4eba|\u8a17\u5730|\u51c6\u5099|\u77ad\u5982|\u6a02\u5c71\u6cca|\u6881\u4e2d\u6cca|\u6881\u51fa\u6cca|\u6881\u5c71\u4f2f|\u7779\u574a|\u6025\u5148\u92d2\u8d85|\u5165\u96f2\u516c\u5b6b\u52dd|\u81e7\u6b67|\u9daf\u8c46\u6e56|\u725b\u5e02\u8863|\u59b2\u65e6|\u8607\u8b93|\u69bb\u6229|\u5357\u5bae\u9020|\u7576\u6642\u8056\u6bcd|\u6b66\u7576\u8056\u6bcd|\u6bd4\u5e72\u4e4b\u57fa|\u56e0\u5974\u6b63\u58eb|\u8ca0\u7fa9\u5339\u5929|\u4f59\u5316\u7279\u5f37/;
  const found = [];
  for (const { b, e, dir } of editions) {
    for (const f of readdirSync(join(dir, 'chapters'))) {
      const t = readFileSync(join(dir, 'chapters', f), 'utf8').replace(/\n/g, '');
      for (const m of t.matchAll(new RegExp(bad, 'g'))) found.push(`${b}/${e} ${f.slice(0, 3)}：${t.slice(Math.max(0, m.index - 8), m.index + 8)}`);
    }
  }
  assert.deepEqual(found, []);
});

test('庚辰本正文與批語沒有亂碼、排版代碼與拆開的署名', () => {
  const base = 'content/honglou/editions/gengchen-78', broken = /[\ue000-\uf8ff]|::|\{\{|迴文字|孟憤|褊志惚|(?<!畸)笏叟/, bad = [];
  for (const kind of ['chapters', 'annotations']) for (const f of readdirSync(join(base, kind))) for (const l of readFileSync(join(base, kind, f), 'utf8').split('\n')) {
    const m = l.match(broken);
    if (m) bad.push(`${kind}/${f} ${l.slice(Math.max(0, m.index - 20), m.index + 20)}`);
  }
  assert.deepEqual(bad, []);
});

test('版本說明裡寫的處數和更正清單一致', () => {
  const books = readFileSync('_data/books.yml', 'utf8');
  const count = (b, e, ...kinds) => { const { counts } = JSON.parse(readFileSync(`content/${b}/editions/${e}/corrections.json`, 'utf8')); return kinds.reduce((n, k) => n + (counts[k] || 0), 0); };
  for (const [said, n] of [
    ['漏抄了 17 處', count('sanguo', 'gutenberg-23950', '漏句')],
    ['有 155 個簡體或轉錯的字', count('rulin', 'wikisource', '殘留簡體', '轉字錯誤')],
    ['更正 247 個打錯的字', count('rulin', 'wikisource', '錯字')],
    ['不同的 91 處照刻本改', count('rulin', 'wikisource', '照刻本改')],
    ['補回 23 處漏字', count('rulin', 'wikisource', '漏字')],
    ['有 9,946 處沒有轉成正體', count('honglou', 'wikisource-120', '殘留簡體')],
  ]) {
    assert.ok(books.includes(said), `books.yml 找不到「${said}」`);
    assert.equal(Number(said.match(/[\d,]+/)[0].replace(',', '')), n, said);
  }
});
