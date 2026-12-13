// Run from the site root. The reader loads WebP from a separate Pages repository.
// A file hash binds a visual review to the exact bytes, even after an in-place swap.
import {readFileSync, readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const reference = JSON.parse(readFileSync(new URL('../tests/jinpingmei-comic-art.json',import.meta.url),'utf8'));
const retired = new Set(reference.retired);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const read = path => readFileSync(path,'utf8');

export function checkArt(gallery) {
  const dir = 'assets/jinpingmei-comic';
  const errors = [], mirrors = new Set(), chapters = new Set();
  let frames=0, checked=0, rejected=0;
  function fingerprint(root,file,id) {
    const digest=sha(readFileSync(join(root,file)));
    if(retired.has(digest)) {
      errors.push(id+' '+file+' 是已撤下的示意圖，請依前後格重畫並複核。');
      rejected++;
    }
    return digest;
  }
  for(const {number:n} of JSON.parse(read('_data/jinpingmei_comic.json')).chapters) {
    const window={}, lines=[];
    runInNewContext(read(join(dir,'ch'+n,'book.js')),{window});
    const panels=window.comicChapters[n].pages.flatMap(p=>p.panels);
    chapters.add(String(n));
    for(const {id,image} of panels) {
      frames++;
      assert.match(image,new RegExp('^ch'+n+'/[a-zA-Z0-9_-]+[.]jpg$'),id);
      if(image.includes('/insert-')) {
        mirrors.add(image);
        const hash=fingerprint(dir,image,id);
        if(hash!==reference.mirrors[image]) errors.push(id+' '+image+' 在站內換過圖，需複核。實得 '+hash);
      }
      if(gallery) {
        const file=image.replace(/[.]jpg$/,'.webp');
        lines.push([id,file,fingerprint(gallery,file,id)]);
        checked++;
      }
    }
    if(gallery) {
      const hash=sha(JSON.stringify(lines));
      if(hash!==reference.chapters[n]) errors.push('第 '+n+' 回的圖檔或排列已變，請核對變更格與前後格。實得 '+hash);
    }
  }
  const files=readdirSync(dir,{recursive:true}).map(s=>s.replaceAll('\\','/')).filter(s=>/^ch\d+\/.*\.jpg$/i.test(s));
  assert.deepEqual(new Set(files),mirrors,'站內有未核對的圖檔，請比對書稿與圖庫。');
  assert.deepEqual(new Set(Object.keys(reference.mirrors)),mirrors,'請逐一複核新增或移除的站內圖檔。');
  assert.deepEqual(new Set(Object.keys(reference.chapters)),chapters,'回目與驗圖清冊不符。');
  return {frames,mirrors:mirrors.size,checked,rejected,errors};
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  assert.ok(process.argv[2],'請指定待發佈圖庫的 v1 目錄。');
  const {errors,...report}=checkArt(process.argv[2]);
  for(const problem of errors) console.error(problem);
  console.log({...report,errors:errors.length});
  if(errors.length) process.exitCode=1;
}
