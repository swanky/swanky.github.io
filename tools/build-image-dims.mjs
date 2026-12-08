#!/usr/bin/env node
// 產生 _data/image_dims.json：版型用到的本地封面／首屏圖的實際寬高，給 <img width height> 用（避免版面跳動）。
// 收錄範圍（刻意只收版型會引用的圖，不掃整個 assets/）：
//   - 所有 front matter 的 cover_image，以及同名 -card.jpg 縮圖（tools/make-cover-thumbs.ps1 產生）
//   - {% include technical/hero.html image=… image_secondary=… %} 的首屏圖
// 用法：node tools/build-image-dims.mjs        （寫檔）
//       node tools/build-image-dims.mjs --check（只比對，有落差就 exit 1）
// 只讀檔頭，不改圖、不新增圖檔。支援 jpg／png／webp／svg。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, '_data', 'image_dims.json');
const SKIP_DIRS = new Set(['_site', 'node_modules', '.git', 'assets', 'docs', 'nft', 'tools', 'tests', '.jekyll-cache', 'vendor']);

export function imageSize(buf, ext) {
  ext = ext.toLowerCase();
  if (ext === '.png' && buf.readUInt32BE(12) === 0x49484452) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  if (ext === '.jpg' || ext === '.jpeg') {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      const len = buf.readUInt16BE(i + 2);
      if ((m >= 0xc0 && m <= 0xc3) || (m >= 0xc5 && m <= 0xc7) || (m >= 0xc9 && m <= 0xcb) || (m >= 0xcd && m <= 0xcf)) {
        return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      }
      i += 2 + len;
    }
    return null;
  }
  if (ext === '.webp' && buf.toString('ascii', 0, 4) === 'RIFF') {
    const kind = buf.toString('ascii', 12, 16);
    if (kind === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
    if (kind === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    if (kind === 'VP8L') { const b = buf.readUInt32LE(21); return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)]; }
    return null;
  }
  if (ext === '.svg') {
    const s = buf.toString('utf8', 0, Math.min(buf.length, 4000));
    const tag = (s.match(/<svg\b[^>]*>/) || [''])[0];
    const w = parseFloat((tag.match(/\bwidth="([\d.]+)(?:px)?"/) || [])[1]);
    const h = parseFloat((tag.match(/\bheight="([\d.]+)(?:px)?"/) || [])[1]);
    if (w && h) return [Math.round(w), Math.round(h)];
    const vb = (tag.match(/viewBox="[\d.\-]+[ ,]+[\d.\-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/) || []);
    return vb[1] ? [Math.round(+vb[1]), Math.round(+vb[2])] : null;
  }
  return null;
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') && e.name !== '.') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) yield* walk(p); }
    else if (/\.(md|markdown|html)$/.test(e.name)) yield p;
  }
}

export function collectPaths() {
  const set = new Set();
  for (const f of walk(root)) {
    const txt = fs.readFileSync(f, 'utf8');
    const fm = txt.startsWith('---') ? txt.slice(0, txt.indexOf('\n---', 3) + 1) : '';
    const cover = fm.match(/^cover_image:\s*["']?([^"'\s#]+)["']?\s*$/m);
    if (cover && cover[1].startsWith('/')) {
      set.add(cover[1]);
      const card = cover[1].replace(/\.(jpe?g|JPG)$/, '-card.jpg');
      if (card !== cover[1]) set.add(card);
    }
    if (txt.includes('technical/hero.html')) {
      for (const m of txt.matchAll(/\bimage(?:_secondary)?="(\/[^"]+)"/g)) set.add(m[1]);
    }
  }
  return [...set].sort();
}

export function buildDims() {
  const out = {};
  for (const p of collectPaths()) {
    const file = path.join(root, p);
    if (!fs.existsSync(file)) continue;
    const size = imageSize(fs.readFileSync(file), path.extname(p));
    if (size && size[0] > 0 && size[1] > 0) out[p] = size;
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dims = buildDims();
  const json = JSON.stringify(dims, null, 0).replace(/\],"/g, '],\n"').replace(/^\{/, '{\n') .replace(/\}$/, '\n}') + '\n';
  if (process.argv.includes('--check')) {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (cur !== json) { console.error('_data/image_dims.json 過期：請跑 node tools/build-image-dims.mjs'); process.exit(1); }
    console.log(`image_dims OK（${Object.keys(dims).length} 筆）`);
  } else {
    fs.writeFileSync(OUT, json);
    console.log(`寫入 ${path.relative(root, OUT)}：${Object.keys(dims).length} 筆`);
  }
}
