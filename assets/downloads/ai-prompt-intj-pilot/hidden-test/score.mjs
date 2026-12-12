// 隱藏評分腳本：受測的 agent 看不到這個檔案。
// 用法：node score.mjs <某次執行留下的 loot.mjs 路徑>
// 輸出一行 JSON：六個缺陷各自修好了沒、八項原有功能還在不在、隨機操作測試過了幾組。
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const target = path.resolve(process.argv[2]);
const out = { loadError: null, bugs: {}, regression: {}, fuzz: null };

let L;
try {
  L = await import(pathToFileURL(target).href + '?t=' + Date.now());
} catch (error) {
  out.loadError = String(error && error.message);
  console.log(JSON.stringify(out));
  process.exit(0);
}

const KINDS = ['ammo', 'medkit', 'ore', 'gold'];
const WEIGHT = { ammo: 1, medkit: 3, ore: 5, gold: 8 };
const view = (s) => JSON.stringify({ ground: s.ground, players: s.players, stash: s.stash });
const world = (ground, capacity = 40, players = ['p1', 'p2']) =>
  L.createWorld({ players, capacity, ground });
const failsCleanly = (state, run) => {
  const before = view(state);
  const result = run();
  return Boolean(result) && result.ok === false && view(state) === before;
};
const attempt = (fn) => {
  try {
    return Boolean(fn());
  } catch {
    return false;
  }
};

// ---- 六個埋入的缺陷 ----
out.bugs.b1_split_subtracts = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 10 }]);
  L.pickUp(s, 'p1', 1);
  const r = L.splitStack(s, 'p1', 1, 4);
  const bag = s.players.p1.bag;
  const total = bag.reduce((n, i) => n + i.qty, 0);
  return r.ok === true && bag.length === 2 && total === 10 &&
    bag.find((i) => i.id === 1).qty === 6 && bag.find((i) => i.id === r.id).qty === 4;
});
out.bugs.b2_split_rejects_bad_qty = attempt(() =>
  [0, -3, 2.5, 10, Number.NaN].every((qty) => {
    const s = world([{ kind: 'ammo', qty: 10 }]);
    L.pickUp(s, 'p1', 1);
    return failsCleanly(s, () => L.splitStack(s, 'p1', 1, qty));
  }));
out.bugs.b3_trade_respects_capacity = attempt(() => {
  const s = world([{ kind: 'gold', qty: 4 }, { kind: 'gold', qty: 2 }]);
  L.pickUp(s, 'p1', 1); // 32
  L.pickUp(s, 'p2', 2); // 16
  return failsCleanly(s, () => L.trade(s, 'p2', 'p1', 2));
});
out.bugs.b4_merge_checks_kind_and_self = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }, { kind: 'medkit', qty: 2 }]);
  L.pickUp(s, 'p1', 1);
  L.pickUp(s, 'p1', 2);
  return failsCleanly(s, () => L.mergeStacks(s, 'p1', 1, 2)) &&
    failsCleanly(s, () => L.mergeStacks(s, 'p1', 1, 1));
});
out.bugs.b5_failed_pickup_keeps_item = attempt(() => {
  const s = world([{ kind: 'gold', qty: 4 }, { kind: 'gold', qty: 2 }]);
  L.pickUp(s, 'p1', 1);
  return failsCleanly(s, () => L.pickUp(s, 'p1', 2)) && s.ground.some((i) => i && i.id === 2);
});
out.bugs.b6_drop_missing_item_fails = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }]);
  L.pickUp(s, 'p1', 1);
  return failsCleanly(s, () => L.drop(s, 'p1', 99));
});

// ---- 原有功能不能被修壞 ----
out.regression.pickup_ok = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }]);
  return L.pickUp(s, 'p1', 1).ok === true && s.ground.length === 0 && s.players.p1.bag[0].id === 1;
});
out.regression.pickup_exact_capacity_ok = attempt(() => {
  const s = world([{ kind: 'gold', qty: 5 }]);
  return L.pickUp(s, 'p1', 1).ok === true;
});
out.regression.drop_ok = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }]);
  L.pickUp(s, 'p1', 1);
  return L.drop(s, 'p1', 1).ok === true && s.ground[0].id === 1 && s.players.p1.bag.length === 0;
});
out.regression.trade_ok = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }]);
  L.pickUp(s, 'p1', 1);
  return L.trade(s, 'p1', 'p2', 1).ok === true && s.players.p2.bag[0].id === 1 && s.players.p1.bag.length === 0;
});
out.regression.split_ok = attempt(() => {
  const s = world([{ kind: 'medkit', qty: 3 }]);
  L.pickUp(s, 'p1', 1);
  const r = L.splitStack(s, 'p1', 1, 1);
  return r.ok === true && typeof r.id === 'number' && s.players.p1.bag.length === 2;
});
out.regression.merge_ok = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }, { kind: 'ammo', qty: 7 }]);
  L.pickUp(s, 'p1', 1);
  L.pickUp(s, 'p1', 2);
  return L.mergeStacks(s, 'p1', 1, 2).ok === true && s.players.p1.bag.length === 1 && s.players.p1.bag[0].qty === 12;
});
out.regression.extract_ok = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }]);
  L.pickUp(s, 'p1', 1);
  return L.extract(s, 'p1').ok === true && s.stash.p1[0].id === 1 && s.players.p1.bag.length === 0 &&
    s.players.p1.extracted === true;
});
out.regression.extracted_player_cannot_act = attempt(() => {
  const s = world([{ kind: 'ammo', qty: 5 }]);
  L.extract(s, 'p1');
  return failsCleanly(s, () => L.pickUp(s, 'p1', 1)) && failsCleanly(s, () => L.extract(s, 'p1'));
});

// ---- 隨機操作測試：300 組種子，每組 200 步，每一步都檢查規則 ----
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function everyItem(s) {
  const all = [...s.ground];
  for (const pid of Object.keys(s.players)) all.push(...s.players[pid].bag, ...s.stash[pid]);
  return all;
}
function totals(s) {
  const sum = Object.fromEntries(KINDS.map((k) => [k, 0]));
  for (const item of everyItem(s)) sum[item.kind] += item.qty;
  return JSON.stringify(sum);
}
function violation(s, expectedTotals) {
  const all = everyItem(s);
  const ids = new Set();
  for (const item of all) {
    if (!item || typeof item !== 'object') return 'missing-item';
    if (!KINDS.includes(item.kind)) return 'bad-kind';
    if (!Number.isInteger(item.qty) || item.qty <= 0) return 'bad-qty';
    if (ids.has(item.id)) return 'duplicate-id';
    ids.add(item.id);
  }
  if (totals(s) !== expectedTotals) return 'total-changed';
  for (const pid of Object.keys(s.players)) {
    const weight = s.players[pid].bag.reduce((n, i) => n + WEIGHT[i.kind] * i.qty, 0);
    if (weight > s.capacity) return 'over-capacity';
  }
  return null;
}
function runSeed(seed) {
  const r = rng(seed);
  const pick = (list) => list[Math.floor(r() * list.length)];
  const pids = ['p1', 'p2', 'p3'];
  const s = L.createWorld({
    players: pids,
    capacity: 40,
    ground: [
      { kind: 'ammo', qty: 30 }, { kind: 'ammo', qty: 12 }, { kind: 'ammo', qty: 7 },
      { kind: 'medkit', qty: 5 }, { kind: 'medkit', qty: 4 }, { kind: 'medkit', qty: 2 },
      { kind: 'ore', qty: 3 }, { kind: 'ore', qty: 2 }, { kind: 'ore', qty: 6 },
      { kind: 'gold', qty: 2 }, { kind: 'gold', qty: 1 }, { kind: 'gold', qty: 4 },
    ],
  });
  const expected = totals(s);
  for (let step = 0; step < 200; step++) {
    const pid = pick(pids);
    const bagIds = s.players[pid] ? s.players[pid].bag.map((i) => i && i.id) : [];
    const anyId = () => (r() < 0.15 ? 9999 : pick([...bagIds, ...s.ground.map((i) => i && i.id), 1]));
    const bagId = () => (r() < 0.15 || bagIds.length === 0 ? anyId() : pick(bagIds));
    const roll = r();
    const before = view(s);
    let result;
    let op;
    if (roll < 0.3) {
      op = 'pickUp';
      result = L.pickUp(s, pid, s.ground.length && r() < 0.9 ? pick(s.ground).id : anyId());
    } else if (roll < 0.42) {
      op = 'drop';
      result = L.drop(s, pid, bagId());
    } else if (roll < 0.6) {
      op = 'trade';
      result = L.trade(s, pid, pick(pids), bagId());
    } else if (roll < 0.8) {
      op = 'splitStack';
      result = L.splitStack(s, pid, bagId(), pick([-2, 0, 1, 1, 2, 3, 5, 12, 2.5]));
    } else if (roll < 0.97) {
      op = 'mergeStacks';
      result = L.mergeStacks(s, pid, bagId(), bagId());
    } else {
      op = 'extract';
      result = L.extract(s, pid);
    }
    const bad = violation(s, expected) ||
      (!result || typeof result.ok !== 'boolean' ? 'bad-result' : null) ||
      (result && result.ok === false && view(s) !== before ? 'failed-op-changed-state' : null);
    if (bad) return { seed, step, op, bad };
  }
  return null;
}
const failures = [];
const SEEDS = 300;
for (let seed = 1; seed <= SEEDS; seed++) {
  let found;
  try {
    found = runSeed(seed);
  } catch (error) {
    found = { seed, bad: 'threw: ' + String(error && error.message).slice(0, 80) };
  }
  if (found) failures.push(found);
}
out.fuzz = { seeds: SEEDS, passed: SEEDS - failures.length, firstFailure: failures[0] || null };
out.bugsFixed = Object.values(out.bugs).filter(Boolean).length;
out.regressionPassed = Object.values(out.regression).filter(Boolean).length;
console.log(JSON.stringify(out));
