// site-palette.test.mjs — 深綠只留給比特幣讀本。
// 站主 2026-12-27：「像是比特幣單區有綠按鈕綠底我覺得可以接受，但跑到別的區域好像就有點怪」。
// 12 月中有一批頁面用了同一組深綠當文字、按鈕、整片底色，散在攝影、技術顧問、金瓶梅、人物圖鑑，12-27 全部換回各區自己的顏色。
// 這裡看的是樣式檔開頭定義的顏色（--ink、--accent、--pine 這類），新頁面再用深綠當主色就會擋下來。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../assets/css/', import.meta.url));
// 可以用深綠的地方和原因
const OK = {
  'bitcoin-atlas.css': '比特幣讀本自己的顏色',
  'plum-game.css': '《金瓶異夢》遊戲介紹頁，跟遊戲畫面同一套',
  'gmf-studio.css': 'GMF 專欄裡重現 GMF Studio 的報價畫面，用它的品牌色',
  'gmf-live-store.css --lane-ink': '兩種付款方式的對照圖，新做法那一邊',
  'agent-lab-score.css --als-sea': 'Web3 學習區的頁，區色本來就是綠',
  'rwa-overview.css --v': '債券換手動畫裡，綠制服代表付錢的那一方',
  'rwa-overview.css --v2': '同上，制服的深色部分',
  'boris-12.css --k': '花費對照圖裡「便宜」那一格',
  'boris-12.css --pc': '圖解裡「好的做法」那一邊',
  'article-fx.css --fx-c': '動畫圖第三種線的顏色，和藍、金並列',
  'article-fx.css --fx-deep': '同上的深色',
  'ai-learn.css --ae-mcp-ink': 'AI 自學教材裡 MCP 固定用這個顏色',
  'se-play.css --who': '小遊戲裡其中一個角色的顏色',
  'se-play.css --w0': '小遊戲裡其中一個角色的顏色',
  'se-topic.css --bc': '全貌圖圖例的其中一類',
  'ai-learn/from-zero/shared.css --c-ink': '教材裡「測試通過」的字',
};
const PASS = /--(?:[\w-]+-)?(?:ok|grn|ok-ink)$/; // 名字就叫 ok 的，是「通過、正確」的標示
const hsl = (hex) => { const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); const x = Math.max(r, g, b), n = Math.min(r, g, b), d = x - n, l = (x + n) / 2; if (!d) return [0, 0, l]; const h = 60 * (x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4); return [h, d / (1 - Math.abs(2 * l - 1)), l]; };
const deepGreen = (hex) => { const [h, s, l] = hsl(hex); return h >= 95 && h <= 182 && s > 0.2 && l < 0.34; };

test('深綠只用在比特幣讀本，其他區用自己的顏色', () => {
  const bad = [];
  for (const f of readdirSync(dir, { recursive: true }).map((p) => String(p).replace(/\\/g, '/')).filter((p) => p.endsWith('.css'))) {
    if (OK[f]) continue; const css = readFileSync(dir + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, name, raw] of css.matchAll(/(--[\w-]+)\s*:\s*#([0-9a-f]{3}|[0-9a-f]{6})\b/gi)) { const hex = raw.length === 3 ? [...raw].map((c) => c + c).join('') : raw; if (deepGreen(hex) && !PASS.test(name) && !OK[`${f} ${name}`]) bad.push(`${f} ${name}: #${raw}`); }
  }
  assert.deepEqual(bad, [], '這幾個顏色是深綠：改用該區的顏色（技術顧問深藍加金、攝影暖黑加金、金瓶梅墨褐加朱紅）；真的是「通過、正確」的標示，就在 OK 登記原因');
});

test('這個檢查真的認得出當時那組深綠', () => {
  for (const hex of ['192f2e', '185c54', '15554d', '1f6b4f', '0f2620', '1b6a52', '1d352f', '203c34', '3f5830']) assert.ok(deepGreen(hex), hex);
  for (const hex of ['232020', '101b38', '264b9d', '0d2436', '8a5d00', '2a1611']) assert.ok(!deepGreen(hex), hex);
});
