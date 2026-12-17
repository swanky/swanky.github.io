// The keys are permanent share targets. Never redirect an old link to a new release.
// A tip describes our edit. A note gives the rationale and links to the vendor.
const open = 'https://developers.openai.com/api/docs/guides/';
const select = open + 'model-selection';
const claude = 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-';
const google = 'https://aistudio.google.com/docs/';
const listed = (provider, family, name, style, tip, note, source, current = false) =>
  ({ provider, family, name, style, tip, note, source, current });

export const models = {
  any: { name: '不限模型', style: 'plain', tip: '不知道版號，先用這一版。' },
  'astra-6.3': listed('OpenAI', 'Astra', 'GPT-6.3 Astra', 'outcome',
    '先說怎樣算完成，保留你要自己決定的事。',
    '6.3 指南建議逐條試刪籠統的格式要求，保留交付標準。交給它自行完成的工作，先寫清楚怎麼驗收、何時該停。', open + 'latest-model?model=gpt-6.3-astra', true),
  'astra-6.2': listed('OpenAI', 'Astra', 'GPT-6.2 Astra', 'goal',
    '先說交付標準，讓它選做法。',
    '6.2 預設行文較精簡。要轉交給沒參加討論的人，記得補上讀者需要的背景。', open + 'latest-model?model=gpt-6.2-astra'),
  'sol-6.2': listed('OpenAI', 'Sol', 'GPT-6.2 Sol', 'finish',
    '從手上的材料開始，最後寫清楚要交什麼。',
    'OpenAI 建議多數日常工作先試 Sol。資料不齊時，先標出哪些部分還缺依據。', select, true),
  'terra-6.1': listed('OpenAI', 'Terra', 'GPT-6.1 Terra', 'visual',
    '附圖時，請它指出判斷依據在圖上哪裡。',
    'Terra 適合讀圖表與畫面。若要比對兩版，附上兩張圖並標明先後。', select, true),
  'luna-6': listed('OpenAI', 'Luna', 'GPT-6 Luna', 'focus',
    '一次處理一件事，標出交付範圍。',
    'Luna 適合簡單、重複的工作。要整理一批紀錄，可先試一筆，對照你要的格式。', select, true),
  'gpt-5.5': listed('OpenAI', 'GPT', 'GPT-5.5', 'goal',
    '先給成果標準，省掉不必要的步驟。',
    '5.5 指南建議先保留不可少的要求，再依實際結果補上細節。', open + 'latest-model?model=gpt-5.5'),
  literal: listed('OpenAI', 'GPT', 'GPT-4.1', 'literal',
    '把任務、要求和交付標準分開。',
    '4.1 會較照字面執行。格式要固定時，補一筆合格範例。', 'https://developers.openai.com/cookbook/examples/gpt4-1_prompting_guide/'),

  'opus-5.5': listed('Claude', 'Opus', 'Opus 5.5', 'separate',
    '把貼上的原文和你要它做的事分開。',
    'Opus 5.5 指南特別提醒，貼信件或網頁要標清楚引文起訖。同樣的思考設定，5.5 也可能比 5 想得更久。', claude + 'opus-5-5', true),
  'opus-5': listed('Claude', 'Opus', 'Opus 5', 'scope',
    '先講交付範圍，避免多寫一份用不到的報告。',
    'Opus 5 預設回覆比更早的 Opus 版本長。需要一頁摘要就直接說，重要例外要留下。', claude + 'opus-5'),
  'fable-5.2': listed('Claude', 'Fable', 'Fable 5.2', 'blockers',
    '寫清楚遇到阻礙時，哪些能繼續、哪些要先問。',
    'Fable 5.2 在較低思考用量做長任務時，有時會提早停下來。把可以先完成的部分和需要授權的動作分開。', claude + 'fable-5-2', true),
  'fable-5.1': listed('Claude', 'Fable', 'Fable 5.1', 'evidence',
    '點明需要查證的部分，缺資料就留待確認。',
    'Fable 5.1 在低思考用量時，有時會憑記憶回答。若有搜尋功能且任務需要最新資料，請直說要查哪一份來源。', claude + 'fable-5-1'),
  claude: listed('Claude', 'Sonnet', 'Sonnet 5.5', 'stop',
    '最後一句說清楚做到哪裡就好。',
    'Sonnet 5 的提示可以先沿用。5.5 遇到開放式要求可能多做一步，先說好哪些事要等你決定。', claude + 'sonnet-5-5', true),
  'sonnet-5': listed('Claude', 'Sonnet', 'Sonnet 5', 'literal',
    '把具體要求和交付標準分欄寫。',
    'Sonnet 5 指南建議明說期望的成果和長度。若需要固定欄位，直接列出欄名。', claude + 'sonnet-5'),
  'haiku-5.5': listed('Claude', 'Haiku', 'Haiku 5.5', 'focus',
    '把這次要做的事和停止條件放在一起。',
    'Haiku 5.5 適合分類和摘取資料。遇到長清單，先寫清楚每筆都要處理到哪裡。', claude + 'haiku-5-5', true),
  'haiku-4.5': listed('Claude', 'Haiku', 'Haiku 4.5', 'literal',
    '固定欄位，補上合格範例。',
    '保留給仍用舊版的讀者。聊天選單可能已經找不到 4.5。', 'https://support.claude.com/en/articles/17444146-claude-haiku-4-5-was-removed-from-the-model-selector'),

  'gemini-4-carbon': listed('Google', 'Gemini 4', '4 Carbon', 'carbon',
    '先定驗收標準，長資料後再提問。',
    'Carbon 適合要反覆核對的複雜任務。涉及難以復原的操作，請把決定權留在自己手上。', google + 'models#gemini-4', true),
  'gemini-4-neon': listed('Google', 'Gemini 4', '4 Neon', 'gemini',
    '先列共通規則，把具體問題放在材料後。',
    'Neon 適合兼顧速度和複雜分析。這裡沿用 Google 的長資料寫法，先給條件，最後交代要做的事。', google + 'models#gemini-4', true),
  'gemini-4-hydrogen': listed('Google', 'Gemini 4', '4 Hydrogen', 'finish',
    '先貼材料，再說這一次要交付的成果。',
    'Hydrogen 適合日常工作。先用短要求試一次，有固定格式再提供樣本。', google + 'models#gemini-4', true),
  'gemini-3.8-flash': listed('Google', 'Gemini 3', '3.8 Flash', 'gemini',
    '先說規則，最後放問題。',
    'Google 開發工具仍列出這款 Flash。一般聊天選單未必能指定舊版。', google + 'models#gemini-3'),
  'grok-4.7': listed('Grok', 'Grok', 'Grok 4.7', 'evidence',
    '區分查到的事實和還沒確認的內容。',
    '要問近期消息，先確認能否搜尋，再指定日期與一手來源。', 'https://docs.grok.com/developers/models', true),
  'deepseek-flash-1214': listed('DeepSeek', 'Flash', 'V4.1 Flash · 1214', 'finish',
    '明列交付標準，再核對一筆範例。',
    '開發工具的 Flash 名稱可能沿用，背後版本會更新。這個選項指 V4.1-Flash-1214。', 'https://api-docs.deepseek.com/quick_start/pricing/', true),
  'deepseek-pro-0813': listed('DeepSeek', 'Pro', 'V4 Pro · 0813', 'outcome',
    '寫清楚判斷標準與你想保留的決定。',
    '這個選項指 V4-Pro-0813。已知條件和缺少的依據可以分開寫，方便之後核對。', 'https://api-docs.deepseek.com/quick_start/pricing/', true),

  // December 2026 links that used a group instead of an exact version.
  gpt: { name: 'GPT 通用版', legacy: true, style: 'goal', tip: '保留舊連結的寫法。可改選 Astra 或 Sol。' },
  gemini: { name: 'Gemini 通用版', legacy: true, style: 'gemini', tip: '保留舊連結的寫法。可改選 Gemini 的版本。' }
};

const explicit = { 'sonnet-5.5': 'claude', 'gpt-4.1': 'literal' };
export function modelKey(value) {
  if (Object.hasOwn(explicit, value)) return explicit[value];
  return Object.hasOwn(models, value) ? value : 'any';
}
export function shareKey(value) {
  return Object.keys(explicit).find(key => explicit[key] === value) || value;
}

// Match the labels in chat apps as well as API names like claude-opus-5-5.
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
export function matchesModel(key, query) {
  const m = models[key];
  if (!m?.provider) return false;
  const brand = { Claude: 'Anthropic', OpenAI: 'ChatGPT', Grok: 'xAI', Google: 'Gemini' }[m.provider];
  const names = [m.provider + m.name, m.family, shareKey(key), (brand || '') + m.name, m.current ? '新款' : ''].map(norm);
  const terms = query.trim().split(/\s+/).map(norm).filter(Boolean);
  if (!terms.length) return !query.trim();
  return terms.every(word => names.some(name => name.includes(word)));
}
