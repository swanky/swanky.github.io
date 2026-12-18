import { nicknames } from './prompt-library.js?v=20261218a';

export const uses = {
  universal: '從想法到成品', share: '寫出轉傳理由', polish: '交件前找漏洞', next: '補齊下一步',
  surprise: '想創意開場', angles: '選角度再完稿', ship: '確認程式修好', edge: '找操作反例',
  'taiwan-rewrite': '改成台灣口吻', 'meeting-actions': '列出負責人', 'line-decline': '拒絕同事請託',
  'decision-brief': '整理決策選項', 'verify-quotes': '核對出處', 'compare-costs': '算出總價差',
  'teach-beginners': '跟做再練習', 'clarify-needs': '先問關鍵問題', 'reproduce-bug': '列出重現步驟'
};

// Keep the article's longer headings searchable alongside everyday descriptions.
const aliases = {
  universal: '想法 說不清楚 交辦 任務 請 AI 幫忙 不知道怎麼問',
  share: '讓人看完想轉傳 最頂最神最令人驚豔 值得分享 轉傳給朋友',
  surprise: '兼顧細節與創意',
  polish: '可落地實證 檢閱 論點 是否可信 找漏洞 挑毛病',
  next: '想看AI多做一步 多想一步',
  angles: '通用型：研究、文章、簡報和一般創作',
  ship: 'AI說修好了 工程型：交給 Claude Code、Codex 這類寫程式的 agent',
  edge: '對抗驗證型：重構、複雜功能、品質改善和測試 測邊界',
  'taiwan-rewrite': 'AI味太重 太像AI 去AI腔 台灣腔 改稿 去除 AI 感 去掉AI味 不要機器味 像真人說話',
  'meeting-actions': '會後追蹤 會議摘要 整理會議重點 會後整理 整理會議記錄 會議分工表 誰負責',
  'line-decline': '拒絕同事 不想答應 怎麼拒絕 想婉拒 回絕',
  'decision-brief': '給主管看 報告老闆 主管摘要 一頁簡報',
  'verify-quotes': '查來源 原文比對 引述查證 核對原文 查引文',
  'compare-costs': '比較兩份報價 便宜 價差 哪個划算',
  'clarify-needs': '需求不清楚 確認需求 先問問題',
  'reproduce-bug': '抓蟲 回報錯誤 怎麼重現'
};
const clean = value => value.normalize('NFKC').toLowerCase().replace(/臺/g, '台').replace(/[^\p{L}\p{N}]/gu, '');

export function findTasks(ordered, { query, filter, favorites, recent }) {
  const phrase = clean(query);
  const words = query.split(/[\s、，,]+/).map(clean).filter(Boolean);
  const candidates = filter === '最近複製'
    ? recent.map(id => ordered.find(task => task.id === id)).filter(Boolean)
    : ordered.filter(task => filter === '全部' || (filter === '收藏' && favorites.has(task.id)) ||
        (filter === '原文' && task.source) || filter === task.group);
  if (!phrase) return candidates;
  // This request needs a choice of outcome, even on a return visit.
  if (phrase === '再好一點') {
    return ['share', 'polish', 'surprise', 'next']
      .map(id => candidates.find(task => task.id === id)).filter(Boolean);
  }

  // A precise name beats an incidental hit in an example. Preserve personal order on ties.
  return candidates.map(task => {
    const labels = [task.title, nicknames[task.id], uses[task.id] || ''].map(clean);
    const keys = (task.keys + ' ' + (aliases[task.id] || '')).split(/\s+/).map(clean);
    const fields = [...labels, ...keys, ...[task.group, task.hint, task.text, task.example, task.question || ''].map(clean)];
    let score = 0;
    if (labels.includes(phrase)) score = 5;
    else if (labels.some(label => label.includes(phrase))) score = 4;
    else if (keys.includes(phrase)) score = 3;
    else if (fields.some(field => field.includes(phrase)) || keys.join('').includes(phrase)) score = 2;
    else if (words.length > 1 && words.every(word => fields.some(field => field.includes(word)))) score = 1;
    return { task, score };
  }).filter(hit => hit.score).sort((a, b) => b.score - a.score).map(hit => hit.task);
}
