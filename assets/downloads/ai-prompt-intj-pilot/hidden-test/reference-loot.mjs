// loot.mjs：撤離射擊遊戲的道具模組。規則見 README.md。（參考解，只用來確認評分腳本本身沒壞）

export const WEIGHT = { ammo: 1, medkit: 3, ore: 5, gold: 8 };

const ok = (extra = {}) => ({ ok: true, ...extra });
const fail = (reason) => ({ ok: false, reason });

export function createWorld({ players, capacity, ground }) {
  const state = { nextId: 1, capacity, ground: [], players: {}, stash: {} };
  for (const { kind, qty } of ground) {
    state.ground.push({ id: state.nextId++, kind, qty });
  }
  for (const pid of players) {
    state.players[pid] = { bag: [], extracted: false };
    state.stash[pid] = [];
  }
  return state;
}

export function weightOf(item) {
  return WEIGHT[item.kind] * item.qty;
}

export function bagWeight(player) {
  return player.bag.reduce((sum, item) => sum + weightOf(item), 0);
}

function activePlayer(state, pid) {
  const player = state.players[pid];
  return player && !player.extracted ? player : null;
}

export function pickUp(state, pid, itemId) {
  const player = activePlayer(state, pid);
  if (!player) return fail('no-player');
  const index = state.ground.findIndex((item) => item.id === itemId);
  if (index === -1) return fail('no-item');
  const item = state.ground[index];
  if (bagWeight(player) + weightOf(item) > state.capacity) return fail('too-heavy');
  state.ground.splice(index, 1);
  player.bag.push(item);
  return ok();
}

export function drop(state, pid, itemId) {
  const player = activePlayer(state, pid);
  if (!player) return fail('no-player');
  const item = player.bag.find((entry) => entry.id === itemId);
  if (!item) return fail('no-item');
  player.bag.splice(player.bag.indexOf(item), 1);
  state.ground.push(item);
  return ok();
}

export function trade(state, fromId, toId, itemId) {
  const from = activePlayer(state, fromId);
  const to = activePlayer(state, toId);
  if (!from || !to) return fail('no-player');
  const index = from.bag.findIndex((item) => item.id === itemId);
  if (index === -1) return fail('no-item');
  const item = from.bag[index];
  if (from !== to && bagWeight(to) + weightOf(item) > state.capacity) return fail('too-heavy');
  from.bag.splice(index, 1);
  to.bag.push(item);
  return ok();
}

export function splitStack(state, pid, itemId, qty) {
  const player = activePlayer(state, pid);
  if (!player) return fail('no-player');
  const item = player.bag.find((entry) => entry.id === itemId);
  if (!item) return fail('no-item');
  if (!Number.isInteger(qty) || qty <= 0 || qty >= item.qty) return fail('bad-qty');
  item.qty -= qty;
  const piece = { id: state.nextId++, kind: item.kind, qty };
  player.bag.push(piece);
  return ok({ id: piece.id });
}

export function mergeStacks(state, pid, intoId, fromId) {
  const player = activePlayer(state, pid);
  if (!player) return fail('no-player');
  const into = player.bag.find((entry) => entry.id === intoId);
  const from = player.bag.find((entry) => entry.id === fromId);
  if (!into || !from) return fail('no-item');
  if (into === from || into.kind !== from.kind) return fail('cannot-merge');
  into.qty += from.qty;
  player.bag.splice(player.bag.indexOf(from), 1);
  return ok();
}

export function extract(state, pid) {
  const player = activePlayer(state, pid);
  if (!player) return fail('no-player');
  state.stash[pid].push(...player.bag);
  player.bag = [];
  player.extracted = true;
  return ok();
}
