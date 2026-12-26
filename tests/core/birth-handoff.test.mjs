import test from 'node:test';
import assert from 'node:assert/strict';
import { saveBirth, takeBirth, handoffNote } from '../../assets/js/core/core-birth-handoff.js';

const mem = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k), size: () => m.size }; };
const birth = { year: 1988, month: 7, day: 9, hour: 0, minute: 0, unknownTime: false, place: '台南市', name: '測試' };

test('帶入一次後清除，午夜 00:00 不會被當成沒填', () => {
  const s = mem();
  assert.equal(saveBirth(birth, s), true);
  assert.deepEqual(takeBirth(s), { year: 1988, month: 7, day: 9, hour: 0, minute: 0, place: '台南市', name: '測試' });
  assert.equal(s.size(), 0);
  assert.equal(takeBirth(s), null);
});

test('不知道出生時間時，不把試算用的正午帶過去', () => {
  const s = mem();
  saveBirth({ ...birth, hour: 12, unknownTime: true }, s);
  const b = takeBirth(s);
  assert.equal(b.hour, null);
  assert.equal(b.minute, null);
});

test('壞資料、缺日期、儲存被封鎖都安全略過', () => {
  const s = mem();
  s.setItem('swk:birth-handoff', '{bad');
  assert.equal(takeBirth(s), null);
  saveBirth({ year: 1988 }, s);
  assert.equal(takeBirth(s), null);
  const blocked = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); }, removeItem() {} };
  assert.equal(saveBirth(birth, blocked), false);
  assert.equal(takeBirth(blocked), null);
});

test('提示會點名沒帶到的欄位', () => {
  assert.match(handoffNote({ hasTime: true, hasCity: true }), /請再選性別，/);
  assert.match(handoffNote({ hasTime: false, hasCity: false }), /出生時間、出生城市、性別/);
});

test('從自我探索首頁帶來的會註明；欄位都有時不多問', () => {
  const s = mem();
  saveBirth({ ...birth, from: 'explore' }, s);
  assert.equal(takeBirth(s).from, 'explore');
  assert.equal(handoffNote({ hasTime: true, hasCity: true, needGender: false }), '已帶入你剛才填的資料，按下面的按鈕就能排盤。');
});
