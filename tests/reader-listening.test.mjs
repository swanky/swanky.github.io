import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {classify, totals} from '../assets/js/reader-listening.js';

const cards = JSON.parse(readFileSync('_data/reader_listening.json', 'utf8'));
const kinds = ['眼睛看見','耳朵聽見','人物推斷'];
const source = url => {
  const chapter = url.split('/').at(-2);
  const prefix = url.startsWith('/honglou/') ? 'honglou-wikisource-120' : 'sanguo-gutenberg-23950';
  return readFileSync('_books/' + prefix + '-' + chapter + '.html', 'utf8');
};

test('琴聲讀本的六句引文逐字落在指定底本、回目與段號', () => {
  assert.equal(cards.length, 6);
  for (const {url, id, quote, kind} of cards) {
    const page = source(url);
    assert.ok(page.includes(url));
    const paragraph = page.split('<p id="' + id + '">')[1]?.split('</p>')[0];
    assert.ok(paragraph?.includes(quote), quote);
    assert.ok(kinds.includes(kind));
  }
  assert.deepEqual(totals(kinds, cards.map(c => c.kind)), [2,2,2]);
});

test('眼見、耳聞、推斷可改選，改選不重複計數', () => {
  const first = classify([], 0, kinds[1]);
  const revised = classify(first, 0, kinds[0]);
  assert.deepEqual(totals(kinds, first), [0,1,0]);
  assert.deepEqual(totals(kinds, revised), [1,0,0]);
  assert.deepEqual(totals(kinds, classify(revised, 1, kinds[2])), [1,0,1]);
});

test('指法和父子的判斷回到原句，保留小說用字', () => {
  const template = readFileSync('_includes/reader-scenes/listening.html', 'utf8');
  for (const [url, quote] of [
    ['/honglou/text/086/', '並不是一個字，乃是一聲'],
    ['/honglou/text/086/', '右手鉤五弦'],
    ['/sanguo/text/095/', '每一門上用二十軍士，扮作百姓，洒掃街道'],
    ['/sanguo/text/095/', '莫非諸葛亮無軍，故作此態？'],
    ['/sanguo/text/095/', '亮平生謹慎，不曾弄險。今大開城門，必有埋伏。']
  ]) {
    assert.ok(source(url).includes(quote));
    assert.ok(template.includes(quote));
  }
});
