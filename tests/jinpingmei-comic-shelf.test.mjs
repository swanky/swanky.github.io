import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {buildPanels, cast, highlights, inStory, place, readBackup, search, seen} from '../assets/js/jinpingmei-comic-shelf.js';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const {chapters} = JSON.parse(read('_data/jinpingmei_comic.json'));
const window = {};
for (const {number} of chapters) {
  runInNewContext(read('assets/jinpingmei-comic/ch'+number+'/book.js'),{window});
}
const panels = buildPanels(window.comicChapters);
const all = [...panels.values()];

test('漫畫目錄、人物頁和每回的導覽都能直接回主站，讀完本回也能從頁尾回去',()=>{
  const home = /<a\b[^>]*href="{{\s*'\/'\s*\|\s*relative_url\s*}}"[^>]*>回主站<\/a>/;
  for (const file of ['jinpingmei/comic/index.html','jinpingmei/comic/cast/index.html','_layouts/jinpingmei-comic.html']) {
    const page = read(file).replace(/\{% include book\/(comic-reader|comic-navigation)\.html [^%]+%\}/g,
      (_, name) => read('_includes/book/'+name+'.html'));
    assert.match(page.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '', home, file);
    if (file.startsWith('_layouts/')) {
      assert.match(page.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? '', home, file);
    }
  }
});

test('漫畫目錄的搜尋範圍涵蓋已收錄的畫格，每格都有原文段落',()=>{
  assert.equal(panels.size,chapters.reduce((sum,item)=>sum+item.panels,0));
  for (const panel of all) {
    assert.ok(panel.image && panel.source && panel.chongzhen,place(panel));
    assert.equal(panels.get(place(panel)),panel);
  }
  const sample = all.filter(m=>m.n<=60);
  const wang=sample.filter(m=>m.text.includes('王婆'));
  assert.ok(wang.length>=100);
  assert.deepEqual(search(sample,' 王婆 ','text').map(place),wang.map(place));
  assert.equal(search(sample,'晨光','alt').length,sample.filter(m=>m.alt.includes('晨光')).length);
  assert.equal(search(all,'   ','all').length,0);
});

test('精選與人物定位有效，提到名字不會自動算成出場',()=>{
  assert.ok(inStory(panels.get('43-21-1'),cast.find(person=>person.slug==='lipinger')));
  for (const key of highlights) assert.ok(panels.has(key),key);
  for (const person of cast) {
    assert.ok(read('_jinpingmei_characters/'+person.slug+'.html').includes('/jinpingmei/characters/'+person.slug+'/'));
    for (const key of person.stops) assert.ok(panels.has(key),person.name+key);
    assert.equal(inStory({text:'我去找'+person.name+'。'},person),false);
    assert.equal(inStory({text:person.name+'：「好。」'},person),true);
  }
});

test('防劇透按格判斷，各回獨立，不會因跳讀而顯示中間沒讀過的回目',()=>{
  const record = {bookmarks:new Map([[2,{n:2,page:17,panel:1}]]),finished:new Set([3])};
  const visible = all.filter(m=>seen(m,record));
  assert.ok(visible.every(m=>m.n===3 || (m.n===2 && m.page<=17)));
  assert.equal(seen(panels.get('2-17-1'),record),true);
  assert.equal(seen(panels.get('2-17-2'),record),false);
  assert.equal(seen(panels.get('1-1-1'),record),false);
  assert.equal(seen(panels.get('3-1-1'),record),true);
});

test('書房還原從本站索引取得圖片，只接受已收錄的畫格和章回',()=>{
  const mark = {n:2,page:17,panel:2};
  const data = {format:'swanky.comic.backup.v1',bookmarks:[mark],favorites:[{...mark,image:'https://invalid.example/image'}],finished:[1],latest:mark};
  const restored = readBackup(data,panels);
  assert.deepEqual(restored.latest,mark);
  assert.equal(restored.favorites[0].image,panels.get('2-17-2').image);
  for (const invalid of [{finished:[-1]},{favorites:[{n:'2',page:17,panel:2}]},{bookmarks:[{...mark,page:999}]},{format:'other'}]) {
    assert.throws(()=>readBackup({...data,...invalid},panels));
  }
});

test('每回都有對應的大圖封面，搜尋連結依各版本分別取段號',()=>{
  for (const {number} of chapters) {
    const id = String(number).padStart(3,'0');
    const file = readFileSync(new URL('../assets/jinpingmei-comic/covers/'+id+'.webp',import.meta.url));
    assert.equal(file.toString('ascii',8,12),'WEBP',id);
    window.comicChapters[number].pages.forEach((sheet,page)=>sheet.panels.forEach((frame,index)=>{
      const item=panels.get(place({n:number,page:page+1,panel:index+1}));
      assert.equal(item.source,frame.sources.wanli[0]);
      assert.equal(item.chongzhen,frame.sources.chongzhen[0]);
    }));
  }
});
