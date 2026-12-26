// core-ai-brief.js — 自我探索工具共用：「給 AI 的完整提問」。
// 介面用語守則（AGENTS.md TA 規則）：畫面上不出現 prompt／Markdown／md／JSON，
// 一律說「完整提問」「複製去問 AI」「存成文字檔」。
//
// 2026-12-26 站主親自試過之後整份重寫，寫法原則（改之前先看）：
//   1. 訪客寫的近況和問題放最前面，問幾件就答幾件；沒寫就請 AI 自己挑重點先講，不要先反問。
//   2. 只告訴 AI「要什麼」，不列一串「不可以」。限制越多，回答越像免責聲明；規定得太細（固定開場、每段附依據），回答會千篇一律。
//   3. 讀者完全不懂命理：正文白話、有生活場景，術語收成一句放在後面。
//   4. 每一年的資料都算好附上，不讓 AI 自己排；跨年那幾週誰是「今年」要講清楚（timeAsk，天數一律照國曆算）。
//   5. 財務可以談風格、配置和停損，但沒寫到的收入、負債要先說假設；命盤只拿來看個性和節奏，不保證獲利。健康從生活狀況談起，不從命盤推病名。
//   6. 說話的對象分三種：成人、還在念書的學生（13～17 歲）、替孩子看的家長（未滿 13 歲），每個主題各有一套問法。
// 改完要拿真的 AI 跑幾個情境再上線：有寫問題／沒寫、只選一題、年底、一月初、學生和孩子的盤、不確定出生時間。
//
// 純函式 buildAiBrief 不碰 DOM（Node 可測）；mountAiBrief 需瀏覽器。

const NL = '\n';

// 想聽的主題（可複選；一個都沒選＝全部）。teen 由學生自己來問，child 由家長來問，senior 是滿 60 歲。
export const TOPICS = {
  self: {
    label: '我是什麼樣的人', kidLabel: '個性', short: '個性',
    ask: '**我這個人**：最明顯的特質、我自己沒發現的盲點、別人怎麼看我，什麼環境讓我發揮、什麼會把我耗光。',
    teen: '**我這個人**：最明顯的特質、大人最容易誤會我的地方、心情不好的時候其實在意什麼，什麼樣的環境會讓我發光。',
    child: '**孩子的個性**：最明顯的特質、大人最容易誤會的地方，生氣、害怕、耍賴的時候心裡真正要的是什麼。',
  },
  love: {
    label: '感情', kidLabel: '交朋友', short: '感情',
    ask: '**感情**：我會被什麼樣的人吸引、相處久了通常卡在哪裡、跟什麼樣的人走得長；單身就講怎麼遇到對的人，有伴就講怎麼把這段關係顧好。',
    teen: '**朋友**：怎麼交到合得來的朋友、跟人起衝突時的反應、怎麼把感受說出來、怎麼拒絕不想做的事。',
    child: '**交朋友**：怎麼交到合得來的朋友、跟同學起衝突時的反應，大人怎麼陪孩子把感受說出來。',
  },
  career: {
    label: '工作', kidLabel: '學習與天賦', short: '工作',
    ask: '**工作**：我最值錢的能力、適合的位置和環境、怎麼跟主管同事配合，留下來、換跑道、自己做各要看什麼條件。',
    teen: '**學習與方向**：最容易上手的事、怎麼讀書對我最有效、適合什麼樣的老師和環境，選組、選系可以往哪些方向想。',
    child: '**學習與天賦**：最容易上手的事、怎麼學最有效、適合什麼樣的老師和環境、可以多試哪些方向。',
    senior: '**工作與退休**：我最值錢的經驗是什麼，還想做事的話適合什麼角色，退下來之後怎麼讓日子有重心。',
  },
  money: {
    label: '錢與投資', kidLabel: '用錢的習慣', short: '錢',
    ask: '**錢與投資**：我靠什麼賺錢、錢最容易從哪裡漏掉、投資時容易犯哪種錯、適合什麼投資風格。資產大概怎麼配（預備金、穩健的、風險高的各放幾成）、虧到多少該停，用兩種情況算給我看；我沒寫到的收入、負債和用錢時間，先說你的假設。命盤拿來看我的個性和節奏，賺賠沒有保證。',
    teen: '**用錢的習慣**：花錢和存錢的傾向、容易在哪裡花過頭，零用錢怎麼分配，可以先學會哪些理財觀念。',
    child: '**用錢的習慣**：對錢和東西的態度，從零用錢開始可以怎麼教。',
    senior: '**錢與退休生活**：每個月的現金流怎麼安排、哪些錢保守放、哪些可以冒一點險，我在什麼情況下容易做錯決定或被話術打動，怎麼跟家人談錢。數字用兩種情況算給我看，我沒寫到的先說你的假設。命盤拿來看我的個性和節奏，賺賠沒有保證。',
  },
  health: {
    label: '健康', short: '身體',
    ask: '**健康**：壓力大的時候，身體和情緒會先出現什麼訊號；作息、飲食、運動怎麼調，給我兩週內就能試的做法，以及怎麼判斷有沒有用。該做哪些檢查照一般醫學建議講就好，命盤不必拿來猜病名。',
    teen: '**身體與情緒**：體力和情緒的節奏、壓力大時的反應，考試期間的作息和運動怎麼安排，什麼時候該找人幫忙。',
    child: '**健康**：體力和情緒的節奏、壓力大時的反應，作息和運動怎麼安排。',
  },
  people: {
    label: '家人與人際', kidLabel: '家人相處', short: '人際',
    ask: '**家人與人際**：跟父母、手足、孩子、朋友、合作對象怎麼相處，誰會幫我、誰會消耗我、界線怎麼拉。',
    teen: '**家人相處**：怎麼讓爸媽聽懂我在想什麼，選組、零用錢和自己的界線怎麼談，跟手足怎麼相處。',
    child: '**親子**：怎麼說話孩子才聽得進去、什麼時候推一把、什麼時候放手，跟手足怎麼相處。',
  },
  cross: {
    label: '四套一致與矛盾的地方', short: '',
    ask: '**四套系統對起來看**：說法一致的地方、互相打架的地方，各自在描述我的哪一面，我可以觀察什麼來判斷哪種說法比較像我。',
    child: '**四套系統對起來看**：說法一致的地方、互相打架的地方，各自在描述孩子的哪一面，我可以觀察什麼來判斷哪種說法比較像。',
  },
  years: { label: '接下來幾年', short: '' },
};
const ALL = ['self', 'love', 'career', 'money', 'health', 'people'];

// 輸入框的示範與「常有人問」：依命盤主人的年紀換一組（13 歲以下由家長來問）
const ASKERS = {
  adult: {
    hint: '例如：工作八年，拿到新公司的邀請，薪水多兩成但要常出差。該不該去？明年適合買房嗎？',
    asks: ['什麼時候適合換工作？', '這段感情走得下去嗎？', '我適合什麼樣的投資方式？', '哪一年適合買房？', '我適合自己創業嗎？', '為什麼我老是覺得累？'],
  },
  senior: {
    hint: '例如：明年打算退休，想把存款重新安排，也想多陪陪家人，但又怕閒下來。',
    asks: ['退休後的日子怎麼安排？', '錢怎麼放比較安心？', '身體要多留意什麼？', '跟孩子怎麼相處比較好？', '接下來幾年哪一年要保守一點？'],
  },
  teen: {
    hint: '例如：高二，在猶豫要選哪個類組，最近跟好朋友有點冷掉。',
    asks: ['我適合往哪個方向念？', '怎麼讀書對我比較有效？', '跟朋友吵架了怎麼辦？', '怎麼讓爸媽聽懂我在想什麼？'],
  },
  child: {
    hint: '例如：小學二年級，功課都要三催四請，最近說不想去上鋼琴課。',
    asks: ['孩子適合怎麼學？', '孩子為什麼老是跟我唱反調？', '可以多試哪些才藝？', '什麼時候推一把，什麼時候放手？'],
  },
};
export const askerOf = (age) => (age == null || Number.isNaN(age) ? 'adult' : age < 13 ? 'child' : age < 18 ? 'teen' : age >= 60 ? 'senior' : 'adult');

const escCell = (s) => String(s == null ? '' : s).replace(/\|/g, '／').replace(/\n/g, ' ');

function renderSection(sec) {
  const parts = [`## ${sec.heading}`];
  if (sec.lines) parts.push(...sec.lines.map((l) => `- ${l}`));
  if (sec.table) {
    const { head, rows } = sec.table;
    parts.push(`| ${head.map(escCell).join(' | ')} |`);
    parts.push(`| ${head.map(() => '---').join(' | ')} |`);
    parts.push(...rows.map((r) => `| ${r.map(escCell).join(' | ')} |`));
  }
  if (sec.note) parts.push('', sec.note);
  return parts.join(NL);
}

// data.outlook：{ rule, thisYear, now, end, daysLeft, years:[{ title, lines }], turns?, months? }
function renderOutlook(o) {
  const parts = [`## 今年和未來三年（已算好${o.rule ? `；${o.rule}` : ''}）`];
  for (const y of o.years) parts.push('', `### ${y.title}`, ...y.lines.map((l) => `- ${l}`));
  if (o.turns && o.turns.length) parts.push('', '這幾年的轉折：', ...o.turns.map((l) => `- ${l}`));
  return parts.join(NL);
}

// 時間怎麼講：年底把篇幅留給未來；國曆過了年、命盤還沒換年時，說清楚哪一年才是「今年」。
// 剩幾天一律照國曆算（一般人說的「今年剩幾天」），命盤自己的換年日另外交代。
export function timeAsk(o, shorts) {
  const G = o.thisYear; const [, m, d] = String(o.today || '').split('-').map(Number); let lead;
  const left = m ? Math.round((Date.UTC(G + 1, 0, 1) - Date.UTC(G, m - 1, d)) / 86400000) : o.daysLeft; const tail = o.end && o.end > `${G}-12-31` ? `（命盤的這一年走到 ${o.end}）` : '';
  if (o.now < G) lead = `現在是 ${G} 年初，我說的「今年」就是 ${G} 年。命盤的 ${o.now} 年${o.end ? `走到 ${o.end} 為止` : '還沒走完'}，帶一句就好，篇幅留給 ${G}～${G + 3} 年。`;
  else if (left <= 100) lead = `${G} 年含今天只剩 ${left} 天${tail}，用兩三句收尾就好，篇幅留給 ${G + 1}、${G + 2}、${G + 3} 這三年。`;
  else lead = `${G} 年還有大約 ${Math.round(left / 30)} 個月，先講剩下的時間怎麼用，再往後看 ${G + 1}、${G + 2}、${G + 3} 年。`;
  return `**接下來幾年**：${lead}先用一張小表把每一年放在一起比（這一年的主題、適合做什麼、要小心什麼），再逐年講${shorts ? `${shorts}會怎麼走` : '會怎麼走'}；直接說哪一年適合往前衝、哪一年該守、轉折在哪裡、現在就能先準備什麼。${o.months ? '' : '資料只排到年，時間講到哪一年就好。'}`;
}

// data: { system, teacher 或 role, basis, lens, title, source, sections, name?, outlook?, lead?, caveats? }
// opts: { say, topics:[], today:'YYYY-MM-DD', age, hide }
//   say＝訪客寫的近況和問題（一個欄位）；situation／question 是舊版的兩個欄位，仍可傳
export function buildAiBrief(data, opts = {}) {
  const say = [opts.say, opts.situation, opts.question].map((t) => String(t || '').trim()).filter(Boolean).join(NL);
  const age = opts.age == null || opts.age === '' ? null : Number(opts.age); const who = askerOf(age); const kid = who === 'teen' || who === 'child'; const child = who === 'child'; const o = data.outlook;
  const picked = (opts.topics || []).filter((k) => TOPICS[k] && (k !== 'years' || o));
  const list = picked.length ? picked : [...(data.lead || []), ...ALL, ...(o ? ['years'] : [])];
  const topics = list.filter((k) => k !== 'years'); const wantYears = !!o && (list.includes('years') || topics.some((k) => k !== 'self' && k !== 'cross'));
  const size = picked.length === 1 ? '兩千字' : picked.length && picked.length < 4 ? '三千字' : say ? '四千字' : '五千字';
  const blocks = [`# 請幫我解讀${child ? data.title.replace(/^我的/, '我孩子的') : data.title}`];
  blocks.push(`請你當一位${data.role || `看過上千張盤的${data.teacher || `${data.system}老師`}`}，說話直接、有溫度，也很懂現實生活裡的工作、感情和錢。我完全不懂命理，請把我當成第一次來聊的朋友。下面的資料都用程式排好了，直接拿來用，不必重排。${data.lens || '看盤的方法由你決定。'}`);

  blocks.push(`## 我的近況和想問的事${NL}${say || `（我沒有特別寫，${picked.length ? '請直接談我選的主題。' : '請你從下面的資料挑重點講。'}）`}`);
  const me = []; const name = data.name || '';
  if (opts.today) me.push(`今天是 ${opts.today}`);
  if (child) me.push(`我是家長，這是我孩子的盤${name ? `，孩子叫${name}` : ''}，${opts.hide ? '還沒上國中' : age < 1 ? '還沒滿 1 歲' : `今年 ${age} 歲`}；請對著我說話`);
  else {
    if (name) me.push(`請叫我${name}`); else if (data.person && !('name' in data)) me.push(...data.person);
    if (age != null && !opts.hide) me.push(kid ? `我 ${age} 歲，還在念書，請用這個年紀的生活舉例` : `我 ${age} 歲`); else if (kid) me.push('我還在念書，未滿 18 歲，請用這個年紀的生活舉例');
  }
  if (me.length) blocks.push(renderSection({ heading: '關於我', lines: me }));
  for (const s of data.sections) blocks.push(renderSection(s));
  if (o) blocks.push(renderOutlook(o));
  if (data.caveats && data.caveats.length) blocks.push(renderSection({ heading: '這份資料要留意的地方', lines: data.caveats }));

  const ask = topics.map((k) => TOPICS[k][who] || TOPICS[k].ask);
  if (wantYears) ask.push(timeAsk(o, topics.map((k) => (kid ? '' : TOPICS[k].short)).filter((t) => t && t !== '個性').join('、')));
  const first = say ? '從我寫的事開始。問了幾件就答幾件，每件先給明確的建議，再講為什麼、怎麼做、哪個時間點比較好，以及出現什麼情況你會改變建議。幾件事互相牽動就一起想。'
    : picked.length ? '' : `先講${child ? '這孩子' : '我'}現在最該知道的事，由你從資料裡挑，每件先給結論，再講為什麼、可以怎麼做。`;
  const then = picked.length ? (say ? '接著談我選的主題：' : '請談我選的主題，每個都先給結論，再講為什麼、可以怎麼做：') : `接著看這些主題，跟我${say ? '寫的事' : '現在'}有關的多講，沒什麼特別的一兩句帶過：`;
  blocks.push([
    '## 請這樣解讀', ...(first ? [first, ''] : []), then, '', ...ask.map((t) => `- ${t}`), '',
    '寫法上我在意這幾件事：',
    `- 像坐在對面聊天那樣寫，以段落為主。每個重點放進一個${child ? '家裡或學校' : '我生活裡'}會發生的場景，具體到換成別人就不成立。寧可少講幾點，也要講透。`,
    `- 正文只用白話。命理的依據（${data.basis || '哪個指標'}）收成一句放在段落最後，講過的依據不必重複。`,
    '- 大膽說出你的推論，包括我可能不想聽的。排好的資料是事實，從資料推出來的是推論，讓我分得出來；重要的推論，告訴我可以回想哪段經歷、觀察什麼，來對照你說得準不準。',
    `- 整份大約${size}，讀得完比寫得多重要，想深入的地方我會接著問。`,
    '- 我知道命理是參考，決定由我自己做，不必一直提醒。', '',
    '結尾幫我收成接下來三個月值得先做的事。如果有什麼問題，我的答案會改變你的建議，也請在最後問我。',
  ].join(NL));
  return blocks.join(NL + NL) + NL;
}

export function briefFilename(system, dateStr) {
  return `${system}-完整提問-${dateStr}.md`;
}

export function todayStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const escHtml = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// getData({ hidePersonal, today }) 回傳某一套系統的資料；topics 不給就用全部主題（四套對照多一項「一致與矛盾」）
// getKey() 回傳這張盤是誰的（生日＋性別）：換了人、輸入框還留著上一個人的內容時，提醒訪客要不要清掉
export function mountAiBrief(container, { getData, getAge, getKey, system, gaTool, topics, intro }) {
  if (!container) return null;
  const keys = (topics && topics.length ? topics : [...ALL, 'years']).filter((k) => TOPICS[k]);
  const id = (s) => `${gaTool}-brief-${s}`;
  container.innerHTML = `
    <div class="ai-brief">
      <div class="ai-brief-head">
        <span class="ai-brief-kicker"><i class="bi bi-chat-square-text"></i> 帶著命盤去問 AI</span>
        <h3>讓 AI 用白話，把這張盤講給你聽</h3>
        <p>${intro || '寫下近況和想問的事，我們會把完整命盤、今年和未來三年的資料一起整理好。'}複製後貼到 ChatGPT、Claude 或 Gemini，就能一路問下去。整理過程都在你的裝置上完成。</p>
      </div>
      <div class="ai-brief-step">
        <label class="ai-brief-label" for="${id('say')}">最近怎麼了？想問什麼？</label>
        <p class="ai-brief-hint" id="${id('say-hint')}">寫得越具體，回答就越具體。一次問好幾件也可以，空著就請 AI 先挑重點講。</p>
        <textarea id="${id('say')}" class="ai-brief-input ai-brief-say" rows="4" maxlength="1200" aria-describedby="${id('say-hint')}"></textarea>
        <p class="ai-brief-stale" id="${id('stale')}" hidden>這段是上一張盤留下來的，換了人記得改。<button type="button">清掉重寫</button></p>
        <div class="ai-brief-asks" id="${id('asks')}" role="group" aria-label="常有人問，按一下就加進去"></div>
      </div>
      <fieldset class="ai-brief-step ai-brief-topics">
        <legend class="ai-brief-label">想聽哪些主題？可以選好幾個</legend>
        <div class="ai-brief-focus" id="${id('topics')}"></div>
      </fieldset>
      <div class="ai-brief-opts">
        <label class="tool-check"><input type="checkbox" id="${id('hide')}"><span>不自動附上生日與稱呼 <small>你自己寫的內容會照原文附上；懂命理的人從命盤也推得出大概的生日</small></span></label>
      </div>
      <details class="ai-brief-preview">
        <summary>看看整理好的完整提問</summary>
        <textarea id="${id('out')}" class="ai-brief-out" readonly rows="12" aria-label="完整提問"></textarea>
      </details>
      <div class="ai-brief-actions">
        <button type="button" class="ai-brief-btn is-primary" id="${id('copy')}"><i class="bi bi-clipboard"></i> 複製去問 AI</button>
        <button type="button" class="ai-brief-btn" id="${id('save')}"><i class="bi bi-download"></i> 存成文字檔</button>
      </div>
      <p class="ai-brief-open">複製後打開：
        <a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a>・<a href="https://claude.ai/new" target="_blank" rel="noopener">Claude</a>・<a href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini</a>
      </p>
      <p class="ai-brief-status" id="${id('status')}" aria-live="polite"></p>
    </div>`;
  const $ = (s) => document.getElementById(id(s));
  const say = $('say');
  const picked = () => [...$('topics').querySelectorAll('input:checked')].map((e) => e.value).filter(Boolean);
  const status = (t) => { $('status').textContent = t; };

  let who = ''; let owner = '';
  function sync() { // 換了命盤主人的年紀，示範、常見問題和主題名稱跟著換；已經選的主題留著
    const key = getKey ? getKey() : ''; if (owner && key !== owner && say.value.trim()) $('stale').hidden = false; owner = key;
    const next = askerOf(getAge ? getAge() : null); if (next === who) return; who = next;
    const kid = who === 'teen' || who === 'child'; const on = picked();
    say.placeholder = ASKERS[who].hint;
    $('asks').innerHTML = `<span class="ai-brief-asks-t">常有人問</span>${ASKERS[who].asks.map((q) => `<button type="button" class="ai-brief-ask" aria-pressed="false">${escHtml(q)}</button>`).join('')}`;
    $('topics').innerHTML = [['', '全部都看'], ...keys.map((k) => [k, (kid && TOPICS[k].kidLabel) || TOPICS[k].label])]
      .map(([k, zh]) => `<label class="ai-brief-chip"><input type="checkbox" value="${k}"${(k ? on.includes(k) : !on.length) ? ' checked' : ''}><span>${escHtml(zh)}</span></label>`).join('');
    press();
  }
  const lines = () => say.value.split('\n').map((l) => l.trim());
  function press() { const now = lines(); $('asks').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(now.includes(b.textContent)))); }

  let timer = 0;
  const build = () => {
    clearTimeout(timer); timer = 0;
    const hide = $('hide').checked; const today = todayStr(); const data = getData({ hidePersonal: hide, today });
    $('out').value = data ? buildAiBrief(data, { say: say.value, topics: picked(), today, age: getAge ? getAge() : null, hide }) : '';
    if (data && !data.outlook && picked().includes('years')) status('今年和未來三年的資料還沒載入，重新整理頁面再試一次。');
    return $('out').value;
  };
  const later = () => { status(''); clearTimeout(timer); timer = setTimeout(build, 250); }; // 內容改了，「已複製」就不算數；打字時不必每個字都重排
  const refresh = () => { sync(); later(); };
  const ga = (action) => { if (window.gtag) window.gtag('event', 'ai_brief', { tool: gaTool, action, focus: picked().join('+') || 'all', has_situation: !!say.value.trim() }); };

  say.addEventListener('input', () => { $('stale').hidden = true; press(); later(); });
  $('stale').querySelector('button').addEventListener('click', () => { say.value = ''; $('stale').hidden = true; press(); later(); say.focus(); });
  $('asks').addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return; const q = b.textContent;
    say.value = lines().includes(q) ? say.value.split('\n').filter((l) => l.trim() !== q).join('\n') : `${say.value.trimEnd()}${say.value.trim() ? '\n' : ''}${q}`;
    press(); later();
  });
  $('topics').addEventListener('change', (ev) => {
    const box = [...$('topics').querySelectorAll('input')]; const all = box[0];
    if (ev.target === all) box.forEach((e) => { e.checked = e === all; }); // 「全部都看」和單選互斥，一個都沒選就回到全部
    else all.checked = !box.slice(1).some((e) => e.checked);
    later(); if (all.checked && ev.target !== all) status('一個都沒選，已改回「全部都看」。');
  });
  $('hide').addEventListener('change', later);
  container.querySelector('.ai-brief-preview').addEventListener('toggle', (ev) => { if (ev.target.open) build(); });
  $('copy').addEventListener('click', async () => {
    const text = build();
    try {
      await navigator.clipboard.writeText(text);
      status('已複製！打開 AI 對話框，貼上、送出就可以。如果貼上後變成一個附件，再補一句「請照裡面寫的回答我」。');
    } catch {
      container.querySelector('.ai-brief-preview').open = true;
      $('out').select();
      status('請長按（或 Ctrl+C）複製上方文字。');
    }
    ga('copy');
  });
  $('save').addEventListener('click', () => {
    const blob = new Blob([build()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = briefFilename(system, todayStr());
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status('已存成文字檔，之後可以直接上傳到 AI 對話裡。');
    ga('save');
  });
  container.querySelectorAll('.ai-brief-open a').forEach((a) => a.addEventListener('click', () => ga('open_' + a.textContent.trim().toLowerCase())));
  refresh();
  return { refresh };
}
