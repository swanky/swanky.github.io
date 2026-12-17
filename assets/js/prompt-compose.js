import { models, modelKey } from './prompt-models.js?v=20261217b';

// These are editing choices for the copy, not controls for a provider's API.
// Keep the deliverable and stop condition specific to each task.
const goals = {
  universal: ['讓拿到成果的人能直接採取下一步，清楚哪些事還沒定案。', '請把成品交給我，別替我對外發送或承諾。'],
  share: ['讓讀者能用自己的話推薦給一個人，轉述時仍保留重要條件。', '只交付讀者要看的成品，不要另外附行銷企畫。'],
  polish: ['讓審稿人分得出已核實的內容和待查的說法。', '交到修正版與查核紀錄就好。沒有看到的資料，請留給我補。'],
  surprise: ['讓人記住一個新鮮的切入點，也說得清它成立的條件。', '交一份完整作品就好，不必附提案過程。'],
  next: ['讓我拿到成品就能做下一件事。', '需要我授權的動作，列為選項後停下來。'],
  angles: ['讓不同方向的差異看得出來，最後有一份能用的定稿。', '完成指定作品後就停，不代為發布。'],
  ship: ['交付能在本機檢驗的改動與驗收紀錄。', '停在本機的改動和測試，保留提交與發布的決定給我。'],
  edge: ['用能重跑的案例確認每條規則是否成立。', '只在指定的測試範圍內工作，別碰正式環境。'],
  'taiwan-rewrite': ['讓收件人一讀就知道發生什麼事、自己受不受影響。', '只回修好的原文，不加改寫心得。'],
  'meeting-actions': ['讓每個承諾都找得到負責人，缺資料就標出來。', '整理到分工表和待議事項為止，不指派新工作。'],
  'line-decline': ['讓對方看得出我婉拒這次請託，仍願意好好相處。', '只寫能直接傳的訊息，不加前言、不代為送出。'],
  'decision-brief': ['讓主管讀完一頁就能決定，或指出還缺的關鍵資料。', '交一頁決策內容，不展開成整份簡報。'],
  'verify-quotes': ['讓編輯沿著每個出處都能回去找到原句。', '只用我附的原文，別自行補寫訪談。'],
  'compare-costs': ['讓我看得出選哪家，以及哪個條件會讓答案翻轉。', '列完要求的試算就停，別代我下單。'],
  'teach-beginners': ['讓第一次接觸的人能自己做下一題。', '示範後出一題就停，等我回答。'],
  'clarify-needs': ['讓我用一個問題釐清最大的歧義。', '停在釐清需求這一步，別先給執行計畫。'],
  'reproduce-bug': ['讓另一個人照著紀錄能在本機重現現象。', '未執行的測試標成待測，別先改程式。']
};

export function compose(task, model, level, brief = '') {
  const [goal, boundary] = goals[task.id] || [task.hint || task.title, '交付指定內容即可。'];
  const input = brief.trim();
  const universal = task.id === 'universal';
  const stop = universal ? '' : boundary;
  const body = (level === 'fast' ? task.quick : task.text) + (universal ? boundary : '');
  const check = level === 'deep' ? task.check : '';
  const join = (...parts) => parts.filter(Boolean).join('\n\n');
  switch (models[modelKey(model)].style) {
    case 'outcome':
      return join(goal, input, body, check, stop);
    case 'finish':
      return join(input, body, goal, check);
    case 'visual':
      return join(input, body, '若附圖與判斷有關，請以圖中可見的細節為準，看不清楚的地方別猜。', check);
    case 'focus':
      return join(body, stop, input && '【這次的任務和材料】\n' + input, check);
    case 'scope':
      return join(stop, input, body, check);
    case 'separate':
      return join(input && '【任務和材料開始】\n' + input + '\n【任務和材料結束】', '【交付要求】\n' + body, check);
    case 'blockers':
      return join(input, body, check, stop, '遇到阻礙時，在上述範圍內先完成能做的部分，別擅自改掉目標或省略限制。');
    case 'evidence':
      return join(input, body, '若需要核對事實，以可核實的資料為準。缺少依據時不要猜。', check);
    case 'carbon':
      return join(goal, input && '【材料與任務】\n' + input, '【請完成】\n' + body, check, stop);
    case 'goal':
      return join(goal, input, body, check);
    case 'literal':
      return join(input && '【任務和材料】\n' + input, '【具體要求】\n' + body, '【交付標準】\n' + goal, check);
    case 'stop':
      return join(input, body, check, stop);
    case 'gemini':
      return join('保留我提供的條件，不把推測寫成事實。', input && '【材料與任務】\n' + input, '【請完成】\n' + body, check);
    default:
      return join(input, body, check);
  }
}
