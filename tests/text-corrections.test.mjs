// 謄錄錯字的更正：清單、原文檔、頁面三邊要一致；來源的排版代碼和打不出來的字不能再混進正文
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { applyEdition, correctChapter, replaceOnce, shiftNote } from '../tools/apply_text_corrections.mjs';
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
      assert.equal(Number(data.corrections_total ?? rows.length), words, `${b}/${e} ${pad}`);
      assert.equal(data.punctuation_fixes ?? 0, fixes.length - words, `${b}/${e} ${pad}`);
    }
  }
});

// 來源頁本來就空著的字：封神第 20 回是電腦沒有的字（左典右頁）；庚辰本三處照來源留空；〈任氏傳〉是《太平廣記》原書缺字
const GAPS = new Set(['fengshen/wikisource 020', 'honglou/gengchen-78 058', 'honglou/gengchen-78 062', 'honglou/gengchen-78 063', 'liaozhai/wikisource 332', 'tang-chuanqi/wikisource 003']);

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
