import test from 'node:test';
import assert from 'node:assert/strict';
import {checkArt} from '../tools/check-comic-art.mjs';

test('漫畫站內補圖須與審過的成品相符，指定圖庫時連同百回實圖驗收',()=>{
  const {frames,mirrors,checked,rejected,errors}=checkArt(process.env.JINPINGMEI_GALLERY);
  assert.ok(mirrors>0 && frames>mirrors);
  assert.deepEqual(errors,[],errors.join('\n'));
  assert.equal(rejected,0);
  if(process.env.JINPINGMEI_GALLERY) assert.equal(checked,frames);
});
