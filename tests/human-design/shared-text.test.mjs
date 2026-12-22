import test from 'node:test';
import assert from 'node:assert/strict';
import { CENTERS } from '../../assets/js/human-design/hd-data-centers.js';
import { CHANNELS } from '../../assets/js/human-design/hd-data-channels.js';
import { GATES } from '../../assets/js/human-design/hd-data-gates.js';
import { AUTHORITIES, CROSS_ANGLES, DEFINITIONS, PROFILES, TYPES } from '../../assets/js/human-design/hd-data-texts.js';

const strings = (v, path = '') => (typeof v === 'string' ? [[path, v]]
  : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => strings(x, `${path}/${k}`)) : []);
const types = ['顯示生產者', '生產者', '顯示者', '投射者', '反映者'];
const auths = ['情緒', '薦骨', '直覺', '意志力', '自我投射', '心智', '月亮'];
const claim = new RegExp(`(?:身為|作為|你是)(?:一[個位名])?(${types.join('|')}|(?:${auths.join('|')})型?權威)`);

// 2026-12 付費報告曾把共用文字寫死成「身為情緒型權威」，不是這種權威的人也會讀到。免費工具同樣是多人共用一套文字。
test('多人共用的文字，不把讀者說成某一種類型或權威', () => {
  const solar = new Set(CHANNELS.filter((c) => c.centers.includes('solar')).map((c) => c.id));
  const shared = { CENTERS, GATES, PROFILES, DEFINITIONS, CROSS_ANGLES, CHANNELS: CHANNELS.filter((c) => !solar.has(c.id)) };
  assert.deepEqual(strings(shared).filter(([, s]) => claim.test(s)), []);
});

test('介紹某一類型的文字，不會自稱另一種類型', () => {
  for (const [id, t] of Object.entries(TYPES)) {
    for (const [path, s] of strings(t)) assert.ok(!claim.test(s) || s.match(claim)[1] === t.nameZh, `${id}${path}：${s}`);
  }
});

test('中文內文沒有殘留英文單字、半形標點或空白欄位', () => {
  const bad = strings({ CENTERS, CHANNELS, GATES, TYPES, AUTHORITIES, PROFILES, DEFINITIONS })
    .filter(([, s]) => /[\u4e00-\u9fff][a-z]{3,}|(?<![A-Za-z])[a-z]{3,}[\u4e00-\u9fff]|[\u4e00-\u9fff][,;:?!][\u4e00-\u9fff]/.test(s) || !s.trim());
  assert.deepEqual(bad, []);
});
