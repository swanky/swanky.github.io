// Names people remember from the column are also shortcuts and search terms.
export const nicknames = {
  universal: '萬用首選', share: '最頂、最神', polish: '無懈可擊', surprise: '驚為天人',
  next: '完美到讓我害怕', angles: '三種切角', ship: '工程驗收', edge: '對抗驗證',
  'taiwan-rewrite': '去 AI 腔', 'meeting-actions': '會議分工', 'line-decline': 'LINE 婉拒',
  'decision-brief': '主管簡報', 'verify-quotes': '查核引述', 'compare-costs': '比較報價',
  'teach-beginners': '教我入門', 'clarify-needs': '釐清需求', 'reproduce-bug': '重現錯誤'
};

// A role is a reading order, never an exclusion rule.
export const roles = {
  '不限角色': [],
  '上班族': ['meeting-actions', 'line-decline', 'decision-brief', 'taiwan-rewrite'],
  '主管／PM': ['decision-brief', 'clarify-needs', 'compare-costs', 'polish', 'meeting-actions'],
  '創作者': ['share', 'surprise', 'angles', 'taiwan-rewrite', 'polish'],
  '研究者': ['verify-quotes', 'polish', 'compare-costs', 'angles'],
  '工程師': ['ship', 'edge', 'reproduce-bug', 'clarify-needs'],
  '老師／學生': ['teach-beginners', 'verify-quotes', 'angles', 'polish']
};

const preferred = ['universal', 'share', 'polish', 'next', 'ship', 'surprise', 'angles', 'edge'];
export function rankTasks(tasks, { favorites, recent, counts, role }) {
  const picks = roles[role] || [];
  const pos = (ids, key) => ids.includes(key) ? ids.indexOf(key) : ids.length;
  // In a role view surface relevant items first. Within each tier use real copies.
  return [...tasks].sort(({id: a}, {id: b}) =>
    Number(picks.includes(b)) - Number(picks.includes(a)) ||
    Number(favorites.has(b)) - Number(favorites.has(a)) ||
    (counts.get(b) || 0) - (counts.get(a) || 0) ||
    pos(recent, a) - pos(recent, b) ||
    pos(picks, a) - pos(picks, b) ||
    pos(preferred, a) - pos(preferred, b));
}

export function shortcuts(tasks, state) {
  const ranked = rankTasks(tasks, state).filter(t => t.id !== 'universal');
  // Keep a personal shortcut available even in a different role.
  const personal = rankTasks(tasks, { ...state, role: '不限角色' }).find(t =>
    t.id !== 'universal' && (state.favorites.has(t.id) || state.counts.has(t.id) || state.recent.includes(t.id)));
  return (personal ? [personal, ...ranked.filter(t => t !== personal)] : ranked).slice(0, 5);
}
