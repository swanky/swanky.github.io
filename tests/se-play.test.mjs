// 動手玩十題：頁面文字寫出來的數字，要和互動區算出來的一樣
import test from 'node:test';
import assert from 'node:assert/strict';
import { calc } from '../assets/js/se-play.js';

const near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} 應該接近 ${b}`);

test('排隊：54 位等 9 分鐘、56 位等 14 分鐘、58 位等 29 分鐘', () => {
  assert.equal(calc.wait(54), 9);
  assert.equal(calc.wait(56), 14);
  assert.equal(calc.wait(58), 29);
  // 排隊人數＝每分鐘來幾位 × 平均等幾分鐘
  for (const n of [6, 30, 54, 58]) near(calc.line(n), (n / 60) * calc.wait(n), 1e-9);
});

test('準時：一百個人各 1%，全部準時約 37%；每個位子兩個人約 99%', () => {
  near(calc.onTime(100, 0.01, false), 0.99 ** 100, 1e-12);
  near(calc.onTime(100, 0.01, false), 0.366, 0.0005);
  near(calc.onTime(100, 0.01, true), 0.99, 0.0001);
});

test('測試：一千次全過，上界約千分之三；一律往上進位', () => {
  assert.equal(calc.upper(1000), 0.3);
  for (const n of [10, 30, 1000, 3000, 1e5, 1e7]) {
    const q = calc.upper(n) / 100;
    assert.ok((1 - q) ** n <= 0.05 + 1e-9, `${n} 次的上界進位後，全過的機會要不到 5%`);
  }
});

test('抽字：機會加起來是 1，溫度越低越集中', () => {
  const s = [3.2, 2.9, 2.1, 1.2, -0.5];
  near(calc.chance(s, 1).reduce((a, b) => a + b), 1, 1e-12);
  assert.ok(calc.chance(s, 0.1)[0] > calc.chance(s, 1)[0]);
  assert.ok(calc.chance(s, 1)[0] > calc.chance(s, 3)[0]);
});

test('時鐘：0 收到附 4 的訊息，變成 5', () => {
  assert.equal(calc.take(0, 4), 5);
  assert.equal(calc.take(9, 4), 10);
});

test('投票：任兩個過半數的小組一定有人重複；4 台和 3 台一樣只能壞 1 台', () => {
  for (let n = 1; n < 12; n++) assert.ok(2 * calc.major(n) > n);
  assert.equal(4 - calc.major(4), 3 - calc.major(3));
});

test('3n+1：6 走 8 步，27 走 111 步、最高 9,232', () => {
  assert.equal(calc.collatz(6).length - 1, 8);
  assert.equal(calc.collatz(27).length - 1, 111);
  assert.equal(Math.max(...calc.collatz(27)), 9232);
});

test('小數：0.5 剛好、0.7 差一點；0.1＋0.2 剛好卡在兩格正中間', () => {
  assert.equal(calc.exact(0.5), '0.5');
  assert.equal(calc.exact(0.1), '0.1000000000000000055511151231257827021181583404541015625');
  assert.notEqual(calc.exact(0.7), '0.7');
  assert.equal(calc.plus('0.1', '0.2'), '0.3');
  assert.equal(calc.plus('0.5', '-0.5'), '0');
  const r = 0.1 + 0.2, u = calc.ulp(r);
  assert.equal(u, 2 ** -54);
  assert.equal(r - u, 0.3);
  near(calc.steps(calc.plus(calc.exact(0.1), calc.exact(0.2)), r, u), -0.5, 1e-6);
  near(calc.steps('0.3', r, u), -0.8, 1e-6);
});
