#!/usr/bin/env node
// node tools/verify-honglou-gallery.mjs [--local ../comic-gallery-books] [--chapter 006] [--save]
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { parseArgs } from 'node:util';
import { imageSize } from './build-image-dims.mjs';

const { values: { local, chapter, save } } = parseArgs({ options: {
  local: { type: 'string' }, chapter: { type: 'string' }, save: { type: 'boolean' }
} });
const site = path => new URL('../' + path, import.meta.url);
const read = path => JSON.parse(readFileSync(site(path), 'utf8'));
const base = read('_data/comic_gallery.json').honglou.image_base;
assert.equal(base, 'https://raw.githubusercontent.com/swanky/comic-gallery/books/honglou/');
const fixture = 'tests/fixtures/honglou-gallery.json';
if (chapter !== undefined) assert.match(chapter, /^\d{3}$/, '回次請用三位數，例如 006');
const selected = name => !chapter || name.startsWith(chapter + '/');
const expected = new Map();
for (const file of readdirSync(site('_data/honglou_full')).filter(f => /^c\d{3}\.json$/.test(f)).sort()) {
  if (chapter && file !== 'c' + chapter + '.json') continue;
  const { number, frames } = read('_data/honglou_full/' + file);
  assert.equal(file, 'c' + number + '.json');
  for (const { id, width, height } of frames) {
    const name = number + '/' + number + '-' + id + '.webp';
    assert.match(id, /^\d+[a-z]?$/, name);
    assert.ok(!expected.has(name), '重複格號 ' + name);
    expected.set(name, [width, height]);
  }
}
assert.ok(expected.size, '找不到指定回目的畫格');
if (local) {
  const files = readdirSync(join(local, 'honglou', chapter || ''), { recursive: true })
    .filter(p => /\.webp$/i.test(p)).map(p => (chapter ? chapter + '/' : '') + p.replaceAll('\\', '/'));
  assert.deepEqual(files.sort(), [...expected.keys()].sort(), '圖庫檔案與分鏡不符');
}

async function download(name) {
  for (let retry = 0; ; retry++) {
    try {
      const response = await fetch(base + name, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw Error('HTTP ' + response.status);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      if (retry === 2) throw Error(name + ' ' + error.message);
      await wait(500 * (retry + 1));
    }
  }
}
const jobs = expected.entries();
const rows = [];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (const [name, size] of jobs) {
    const bytes = local ? readFileSync(join(local, 'honglou', name)) : await download(name);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', name);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', name);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, name + ' 檔案長度不符');
    assert.deepEqual(imageSize(bytes, '.webp'), size, name);
    rows.push([name, ...size, createHash('sha256').update(bytes).digest('hex')]);
  }
}));

const previous = existsSync(site(fixture)) ? read(fixture) : { base, frames: [] };
assert.equal(previous.base, base);
const sorted = list => list.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
const merged = sorted([...previous.frames.filter(([name]) => !selected(name)), ...rows]);
assert.equal(new Set(merged.map(row => row[3])).size, merged.length, '不同畫格重複使用同一張圖');
if (save) {
  mkdirSync(site('tests/fixtures'), { recursive: true });
  const lines = merged.map(row => '    ' + JSON.stringify(row)).join(',\n');
  writeFileSync(site(fixture), '{\n  "base": ' + JSON.stringify(base) + ',\n  "frames": [\n' + lines + '\n  ]\n}\n');
} else {
  assert.deepEqual(sorted(rows), previous.frames.filter(([name]) => selected(name)), '圖庫與驗收清單不符');
}
console.log('紅樓夢圖庫 ' + (local ? '本機' : '網路') + '核對通過 ' + rows.length + ' 格' + (save ? '，清單共 ' + merged.length + ' 格' : ''));
