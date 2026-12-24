// 謄錄錯字的更正：清單、原文檔、頁面三邊要一致；來源的排版代碼和打不出來的字不能再混進正文
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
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
      assert.equal(words ? JSON.parse(data.corrections).length : 0, words, `${b}/${e} ${pad}`);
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
