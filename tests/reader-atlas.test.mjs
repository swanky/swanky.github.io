import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { invite, mergeBackup, relate, validEntry } from '../assets/js/reader-atlas.js';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const music = JSON.parse(read('_data/atlas_music.json'));
const picks = JSON.parse(read('_data/atlas_picks.json'));
const atlas = read('readers/atlas/index.html');
const item = {id:'personal-abc',kind:'團體',title:'試聽',area:'music',role:'樂團',note:'留待下次聽',url:'https://example.org/music'};
const list = {version:1,stars:['music-bach'],items:[item]};

test('六區索引有公開入口，兩份選集的關聯指向具名條目和可查閱的資料', () => {
  const description = atlas.match(/^description: (.*)$/m)[1];
  assert.ok(read('llms.txt').includes('](https://swanky.github.io/readers/atlas/): '+description));
  assert.ok(read('readers/index.html').includes('/readers/atlas/'));
  for (const area of ['music','art','photo','books','crypto','tech']) assert.ok(atlas.includes('id: '+area+','));
  for (const catalog of [music,picks]) {
    const ids = new Set(catalog.map(x=>x.id));
    assert.equal(ids.size,catalog.length);
    for (const x of catalog) {
      assert.match(x.id,/^[a-z0-9-]+$/);
      assert.ok(x.name && x.roles.length && x.note && x.source);
      assert.match(x.url,/^(https:\/\/|\/(?!\/))/);
      assert.ok(x.related.every(id=>id!==x.id && ids.has(id)),x.id);
      if (catalog===picks) assert.ok(atlas.includes('id: '+x.category+','));
    }
  }
  assert.ok(picks.some(x=>x.related.some(k=>picks.find(y=>y.id===k).category!==x.category)));
});
test('古典音樂可從不同身分找同一場演出，從任一條目都能接著讀完整組', () => {
  for (const role of ['作曲家','指揮家','演奏家','樂團','樂曲','錄音']) assert.ok(music.some(x=>x.roles.includes(role)));
  for (const entry of music) {
    const seen = new Set([entry.id]);
    for (const id of seen) for (const next of music.find(x=>x.id===id).related) seen.add(next);
    assert.equal(seen.size,music.length);
  }
});
test('匯入重複備份不新增副本，不蓋過這台裝置已編輯的項目', () => {
  const incoming = {version:1,stars:['music-bach','music-gould'],items:[{...item,note:'更早的筆記'},{...item,id:'personal-2'}]};
  const merged = mergeBackup(list,incoming);
  assert.equal(merged.items[0].note,item.note);
  assert.equal(merged.items.length,2);
  assert.deepEqual(merged.stars,['music-bach','music-gould']);
  assert.deepEqual(mergeBackup(merged,incoming),merged);
  assert.equal(list.items.length,1);
});
test('沒有網址也能收藏，拒絕錯誤的版本、領域、識別碼與不安全網址', () => {
  assert.ok(validEntry({...item,url:''}));
  for(const invalid of [{id:''},{id:['personal-1']},{area:'missing'},{title:' '},{url:'javascript:void(0)'},{url:'https://user@example.org/'}])
    assert.throws(()=>mergeBackup(list,{...list,items:[{...item,...invalid}]}));
  assert.throws(()=>mergeBackup(list,{...list,version:0}));
});
test('名字之間的關聯來自條目本身：一起看、合作題目裡提到的攝影師、兩本小說的同名人物', () => {
  const card = (id,group,kind,title,alias='',related=[]) => ({id,group,kind,title,alias,related});
  const links = relate([
    card('a','music','人物','巴赫','',['b','missing']),
    card('b','music','作品','郭德堡變奏曲'),
    card('c','photo','人物','蒂姆．沃克','Tim Walker'),
    card('d','photo','作品','Tim Walker 與 Tilda Swinton'),
    card('e','photo','作品','《The Americans》'),
    card('f','books','小說角色','潘金蓮'),
    card('g','books','小說角色','潘金蓮'),
    card('h','music','人物','潘金蓮'),
  ]);
  const near = id => [...links.get(id)];
  assert.deepEqual(near('a'),['b']);
  assert.deepEqual(near('b'),['a']);
  assert.deepEqual(near('d'),['c']);
  assert.deepEqual(near('e'),[]);
  assert.deepEqual(near('f'),['g']);
  assert.deepEqual(near('h'),[]);
});
test('人物預覽的連結沿用條目自己的連結，說得出是誰、會看到什麼', () => {
  assert.equal(invite('Richard Avedon','看作品與生平'),'看 Richard Avedon 的作品與生平');
  assert.equal(invite('潘金蓮','看人物介紹'),'看潘金蓮的人物介紹');
  assert.equal(invite('Dovima','讀攝影專題'),'讀攝影專題');
  assert.equal(invite('巴赫','荷蘭巴赫協會'),'接著看「荷蘭巴赫協會」');
});
test('名字牆的名字從下面的條目取出，不另外維護一份名單', () => {
  const page = read('readers/atlas/index.html');
  assert.match(page,/\{% capture shelf %\}[\s\S]*reader-card\.html[\s\S]*\{% endcapture %\}/);
  assert.match(page,/\{% assign groups = shelf \| split: '<section class="ca-section"' %\}/);
  assert.equal(page.match(/\{\{ shelf \}\}/g).length,1);
});
