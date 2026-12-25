---
title: "換 AI 工具不用重來：我怎麼讓 Hermes Agent、Claude Code、Codex 共用同一套規則和技能"
seo_title: "AGENTS.md、SKILL.md 怎麼跨工具共用？Claude Code、Codex、Hermes Agent 多 agent 規則與技能管理實作"
date: 2026-12-08
published: true
categories: [technical]
tags: [ai-agent, agents-md, agent-skills, claude-code, codex, hermes, agentic-engineering]
layout: article
cover_image: /assets/img/linkedin/shared-agent-context-agents-md-skills.jpg
cover_alt: "插畫：夜間的深藍工作室裡，三台造型不同的終端機用光纜連到中央一本發光的大書；水手服少女站在右側，把一張發光卡片插進木製卡片抽屜，角落層架上有一個封口的發光玻璃罐。"
hero_image: true
use_glightbox: true
cta_context: ai-agent
related_posts:
  - grok-x-relay-experiment
  - harness-loop-graph-ai-agent-layers
  - scaffolding-thin-harness-agent-architecture
description: "規則寫一次，三個 AI 工具都讀得到：工具中立的總綱、薄入口、共用技能、自動檢查與資安防線。哪些帶得走、哪些要另外搬，也分別說清楚。"
keywords: AGENTS.md, SKILL.md, Agent Skills, Agent Plugins, CLAUDE.md, Claude Code, Codex, Hermes Agent, MCP, Agentic AI Foundation, 多 agent 協作, AI Agent 導入, 規則共用, 技能共用, Interoperable Context, 廠商綁定, 指令檔投毒, 史旺基, Swanky Studio
extra_css: |
  .post-content .sc-wrap { overflow-x: auto; margin: 20px 0; border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; }
  .post-content .sc-table { min-width: 640px; width: 100%; border-collapse: collapse; font-size: 0.92em; margin: 0; }
  .post-content .sc-table caption { caption-side: top; text-align: left; color: #5F5B53; font-size: 0.92em; padding: 10px 14px 8px; }
  .post-content .sc-table th { background: #FBF3DC; border-bottom: 3px solid #E5A300; text-align: left; padding: 9px 10px; line-height: 1.3; }
  .post-content .sc-table td { border-bottom: 1px solid #EEE9DD; padding: 8px 10px; vertical-align: top; line-height: 1.5; overflow-wrap: break-word; }
  .post-content .sc-table td:first-child, .post-content .sc-table th:first-child, .post-content .sc-yes, .post-content .sc-no { white-space: nowrap; }
  .post-content .sc-table--practices th:first-child, .post-content .sc-table--practices td:first-child { white-space: normal; width: 26%; }
  .post-content .sc-table--practices th:nth-child(2), .post-content .sc-table--practices td:nth-child(2) { width: 38%; }
  .post-content .sc-table tbody tr:nth-child(even) td { background: #FDFAF3; }
  .post-content .sc-yes { color: #2E8B57; font-weight: 800; }
  .post-content .sc-no { color: #D0573A; font-weight: 800; }
  .post-content .sc-gloss { border: 1px solid #E6E1D6; border-radius: 12px; background: #FDFAF3; padding: 10px 16px; margin: 18px 0; }
  .post-content .sc-gloss summary { cursor: pointer; font-weight: 800; color: #8A5D00; }
  .post-content .sc-gloss dl { display: grid; grid-template-columns: max-content 1fr; gap: 6px 14px; margin: 12px 0 4px; font-size: 0.95em; }
  .post-content .sc-gloss dt { font-weight: 700; }
  .post-content .sc-gloss dd { margin: 0; color: #4A463F; }
  .post-content .sc-note { border-left: 4px solid #E5A300; background: #FDFAF3; padding: 10px 16px; margin: 18px 0; border-radius: 0 10px 10px 0; }
  @media (max-width: 600px) { .post-content .sc-gloss dl { grid-template-columns: 1fr; gap: 2px; } .post-content .sc-gloss dd { margin-bottom: 8px; } }
  @media (max-width: 600px) { .post-content .sc-table caption::after { content: "（表格可以左右滑動）"; display: block; color: #8A5D00; font-weight: 700; margin-top: 4px; } }
---

你花了半年，把團隊的 AI 工具調教到會照規矩做事：哪些指令能跑、文案不能寫什麼、交付前要驗什麼。然後公司決定換一家，或多加一家。

這半年寫下來的東西，有多少能帶過去？

2026 年 12 月 7 日，一個叫 Interoperable Context 的網站貼出一封公開信，談的就是這件事。[[1]](https://interoperable-context.org/letter) 信裡主張：使用者寫下來的指令、技能、知識庫和文件，應該能在不同廠商的 agent 之間重複使用；它點名的基礎是 MCP、AGENTS.md、Agent Skills 和 Agent Plugins 這四個已經在用的標準。頁面的合作者（Collaborators）欄列出 OpenAI、Notion、Microsoft、NVIDIA。TNW 的報導特別點出：創造 MCP 的 Anthropic 不在這四家裡面。[[11]](https://thenextweb.com/news/interoperable-context-letter-ai-agent-memories-private) 信裡沒有時程，也沒說哪些產品先支援。

信裡有一句我覺得最實在：不是所有資料都需要互通，對話歷史、記憶、個人化設定，使用者和平台都可以合理期待它們留在各自的 agent 裡。[[1]](https://interoperable-context.org/letter)

所以，最穩當帶得走的，是你**寫下來**的東西。

我自己的網站，程式碼、文章和規則檔都放在同一個專案資料夾裡（工程師叫它 repo），平常就有三個 AI 工具輪流進來做事：Claude Code、Codex，還有 Hermes Agent。它們讀檔的方式各不相同，我也不想維護三份規則。這篇記錄我現在的做法：哪些東西放哪裡、怎麼檢查有沒有走樣、被糾正之後怎麼寫回去，以及共用之後多出來的資安風險。公開信講的是方向，這篇講的是一個人今天就能做到哪裡。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>標準早就在跑，公開信是宣示</strong>：MCP、AGENTS.md、Agent Skills 已交給 Linux 基金會底下的中立組織管理。你要關心的不是誰簽了信，是自己的檔案用不用這些格式。</li>
    <li><strong>同一個資料夾，三個工具讀到的檔案不一樣</strong>：Hermes Agent 遇到 AGENTS.md 就不讀 CLAUDE.md；Claude Code 有 CLAUDE.md 就以它為準。共用規則只能放在大家都會讀的那一份。</li>
    <li><strong>一份總綱、幾行薄入口、一份技能正本</strong>：AGENTS.md 寫工具中立的規則，CLAUDE.md 只寫執行方式；技能用 SKILL.md 格式，其他位置用腳本產生鏡像，測試比對有沒有漂移。</li>
    <li><strong>規則檔是給 AI 的參考，不是強制</strong>：能測就交給測試，絕對禁止的交給權限設定，被糾正就寫回檔案、記憶排最後。各家官方文件也都這樣建議。共用的規則檔同時是共用的攻擊面，要當程式碼審。</li>
    <li><strong>讀不到總綱的 agent，只能給通用答案</strong>：我用的 Grok Bot 讀不到這個專案資料夾，它擬的健檢指令就撞上兩條站上規則。把總綱開給它，或把它的產出當草稿再對照。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">先看懂局勢</span><ol class="article-toc-items">
      <li><a href="#standards">四個標準各管什麼，誰在管</a></li>
      <li><a href="#loading">同一個資料夾，三個工具讀到的不一樣</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">我的做法</span><ol class="article-toc-items">
      <li><a href="#master">一份總綱，幾行薄入口</a></li>
      <li><a href="#skills">技能只留一份正本，鏡像交給腳本</a></li>
      <li><a href="#lint">能機械判斷的規則，交給測試</a></li>
      <li><a href="#knowledge">知識庫就用 Markdown</a></li>
      <li><a href="#practices">拿官方最佳實踐來對照</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">風險與導入</span><ol class="article-toc-items">
      <li><a href="#security">共用的規則檔，也是共用的攻擊面</a></li>
      <li><a href="#failure">這套做法會怎麼壞</a></li>
      <li><a href="#outside">第四個 agent：讀不到總綱的那一個</a></li>
      <li><a href="#portable">帶得走的，和要另外搬的</a></li>
      <li><a href="#enterprise">企業導入時，我會先做這八件事</a></li>
    </ol></li>
  </ol>
</nav>

<details class="sc-gloss">
  <summary>先看名詞小抄（點開）</summary>
  <dl>
    <dt>Agent（AI 代理）</dt><dd>會自己讀檔、改檔、跑指令，一步步把任務做完的 AI 工具。本文的三個例子是 Claude Code、Codex、Hermes Agent。</dd>
    <dt>專案資料夾（repo）</dt><dd>一個專案的全部檔案，以及每一次修改的紀錄。</dd>
    <dt>AGENTS.md</dt><dd>放在專案裡、寫給 AI 工具看的說明書，像是給 agent 讀的 README。</dd>
    <dt>CLAUDE.md</dt><dd>Claude Code 專用的同類檔案。</dd>
    <dt>技能（skill）</dt><dd>一個資料夾，裡面一份 SKILL.md 寫「什麼時候用、怎麼做」，可以附腳本和參考檔。AI 需要時才整份讀進來。</dd>
    <dt>MCP</dt><dd>讓 AI 工具連接外部資料與服務的共通介面。</dd>
    <dt>外掛（plugin）</dt><dd>把技能和 MCP 連線打包在一起、可以一次安裝的套件。</dd>
    <dt>測試／lint</dt><dd>自動檢查有沒有違反規則的程式，跑一次就知道過或不過，不靠誰記得。</dd>
    <dt>hook（掛鉤）</dt><dd>在 AI 做某個動作前後自動執行的程式，例如「每次結束前一定跑測試」。它會自動執行，不靠 AI 記得；檢查沒過要不要擋下來，看你怎麼設定。</dd>
    <dt>權限設定</dt><dd>工具層級的允許／禁止清單，例如「不准讀 .env 檔」。它擋的是工具本身的讀檔動作；要讓檔案真正保密，還得靠電腦的檔案權限或沙箱隔離。</dd>
    <dt>提示注入（prompt injection）</dt><dd>把惡意指示藏在 AI 會讀的內容裡，讓 AI 誤以為那是使用者交代的事。</dd>
  </dl>
</details>

## 四個標準各管什麼，誰在管 {#standards}

公開信點名的四個標準，其實分工很清楚，而且大多已經不歸單一公司管：

<div class="sc-wrap">
<table class="sc-table">
  <caption>公開信點名的四個標準（查核日 2026-12-08）</caption>
  <thead><tr><th>標準</th><th>管什麼</th><th>誰在維護</th><th>我的用法</th></tr></thead>
  <tbody>
    <tr><td><strong>MCP</strong></td><td>AI 怎麼連外部資料與服務</td><td>Anthropic 捐給 Linux 基金會的 Agentic AI Foundation（AAIF），2025-12 起 <a href="https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation">[8]</a></td><td>瀏覽器自動化等外部工具</td></tr>
    <tr><td><strong>AGENTS.md</strong></td><td>寫給 AI 的專案說明書</td><td>OpenAI 捐給 AAIF，同一天 <a href="https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation">[8]</a></td><td>規則總綱</td></tr>
    <tr><td><strong>Agent Skills</strong></td><td>可重複使用的做法（SKILL.md）</td><td>Anthropic 2025-12 發布，2026-10-22 捐給 AAIF <a href="https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation">[9]</a></td><td>十一個網站技能</td></tr>
    <tr><td><strong>Agent Plugins</strong></td><td>把技能和 MCP 打包成可攜套件</td><td>技術指導委員會的核心維護者來自 Amazon、Cursor、Microsoft、OpenAI、Vercel <a href="https://agent-plugins.org/">[10]</a></td><td>還沒用</td></tr>
  </tbody>
</table>
</div>

幾個數字可以看出規模：AGENTS.md 官網說已有超過六萬個開源專案在用；[[2]](https://agents.md/) Anthropic 說 Agent Skills 發布以來，已有七十多個 agent 平台整合，包括 ChatGPT、Cursor、GitHub Copilot 和 VS Code。[[9]](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) 這些都是各方自己的說法，我沒有另外驗證。

我的判斷是：Anthropic 沒出現在信上，不代表它站在互通的對面。這四個標準裡，有兩個是它做出來、再交給中立基金會管的。這封信比較像四家公司公開表態，標準本身還是在基金會和規格文件裡長。

對使用者來說，重點不是誰簽了信，是**你寫下來的東西，是不是用這些格式寫的**。如果是，今天就帶得走；如果不是，等再多封公開信也沒用。

## 同一個資料夾，三個工具讀到的不一樣 {#loading}

在專案裡放一份規則檔，不等於每個工具都會讀到它。每個工具找規則檔的方式不同，不一定會讀你以為它讀了的那一份。

我把三個工具的官方文件翻出來對照：

<div class="sc-wrap">
<table class="sc-table">
  <caption>三個工具怎麼找專案規則與技能（依各家官方文件，查核日 2026-12-08）</caption>
  <thead><tr><th>工具</th><th>專案規則檔</th><th>同時有 AGENTS.md 和 CLAUDE.md 時</th><th>技能放哪裡</th></tr></thead>
  <tbody>
    <tr><td><strong>Claude Code</strong></td><td>CLAUDE.md；新版也能直接讀 AGENTS.md</td><td>預設只讀 CLAUDE.md。CLAUDE.md 裡寫一行 <code>@AGENTS.md</code>，就會把 AGENTS.md 一起載入 <a href="https://code.claude.com/docs/en/memory">[4]</a></td><td><code>.claude/skills/</code> <a href="https://code.claude.com/docs/en/memory">[4]</a></td></tr>
    <tr><td><strong>Codex</strong></td><td>AGENTS.md <a href="https://agents.md/">[2]</a></td><td>讀 AGENTS.md</td><td>從目前資料夾一路往上，掃每一層的 <code>.agents/skills/</code> <a href="https://learn.chatgpt.com/zh-Hant/docs/build-skills">[5]</a></td></tr>
    <tr><td><strong>Hermes Agent</strong></td><td>.hermes.md、AGENTS.md、CLAUDE.md 等都認得</td><td>只載入一種，先找到先用：AGENTS.md 排在 CLAUDE.md 前面，所以讀 AGENTS.md <a href="https://hermesagent.com/docs/user-guide/features/context-files">[7]</a></td><td>自己的技能目錄；另可用 <code>external_dirs</code> 掃描共用目錄 <a href="https://hermesagent.com/docs/user-guide/features/skills">[6]</a></td></tr>
  </tbody>
</table>
</div>

這張表最重要的一格，是第三欄。

同一個專案資料夾裡同時放 AGENTS.md 和 CLAUDE.md，Claude Code 以 CLAUDE.md 為準，Hermes Agent 卻只讀 AGENTS.md、看不到 CLAUDE.md。如果你把「文案不能出現雇主名」這種規則寫在 CLAUDE.md，Claude Code 會照做，Hermes Agent 根本不知道有這條。

所以第一個原則很簡單：**要所有工具都遵守的規則，只能放在所有工具都會讀的那一份。** 以目前三家的讀法，那一份是 AGENTS.md。

不只這三家。GitHub Copilot 也讀 AGENTS.md，而且同一個專案資料夾裡有多份時，**離正在改的檔案最近的那一份優先**；[[12]](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) AGENTS.md 官網對巢狀檔案也是同樣的規則。[[2]](https://agents.md/) Gemini CLI 預設讀 GEMINI.md，要它讀 AGENTS.md，得在設定檔的 `context.fileName` 裡加上去。[[13]](https://geminicli.com/docs/cli/gemini-md/)

讀法也會隨版本改變。Claude Code 的文件寫明，直接讀 AGENTS.md 需要 v2.1.277 以後的版本，有些情境讀不到，這時還是要從 CLAUDE.md 匯入。[[4]](https://code.claude.com/docs/en/memory) 這也是我不靠記憶、每次照官方文件核對的原因。

## 一份總綱，幾行薄入口 {#master}

我的做法是把規則分成兩層：

- **總綱**（AGENTS.md）：寫給任何 agent 的專案事實與規則；只屬於某一個工具的權限、指令語法和執行細節不放這裡。
- **薄入口**（CLAUDE.md 這類工具專屬檔）：只寫「這個工具怎麼載入總綱、怎麼執行」，不另訂專案規則。

<figure>
  <a href="{{ '/assets/img/technical/shared-agent-context/shared-context-architecture.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="shared-agent-context" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/shared-agent-context/shared-context-architecture-mobile.svg' | relative_url }}" width="420" height="1006"><img src="{{ '/assets/img/technical/shared-agent-context/shared-context-architecture.svg' | relative_url }}" alt="架構圖：Claude Code 透過 CLAUDE.md 匯入 AGENTS.md，Codex 與 Hermes Agent 直接讀 AGENTS.md；AGENTS.md 是唯一的總綱，指向技能正本、Markdown 知識庫與自動檢查三樣共用資產；記憶與對話歷史要靠各家自己的匯入工具另外搬" width="960" height="640"></picture>
  </a>
  <figcaption>自製圖解：我的網站專案資料夾目前的分工。工具讀檔規則依官方文件 <a href="https://code.claude.com/docs/en/memory">[4]</a><a href="https://learn.chatgpt.com/zh-Hant/docs/build-skills">[5]</a><a href="https://hermesagent.com/docs/user-guide/features/context-files">[7]</a>。</figcaption>
</figure>

### 總綱裡放什麼

我網站的 AGENTS.md 開頭就寫明它是「單一真相來源」，內容大致分成這幾塊：

1. 專案概觀，以及深入文件放在哪裡。
2. 建置、測試、部署的指令，以及「完成」要附什麼證據。
3. 內容規範：語言、用詞、稱謂、哪些字永遠不能出現。
4. 環境事實與既知陷阱：例如哪個背景程序會在操作空檔把檔案改回去。
5. 共用技能的位置與同步方式。
6. 跨 agent 原則：不覆蓋使用者沒提交的變更、不讀機密檔、專案資料夾裡不寫死模型或 API 金鑰。

這些規則不管誰來做都成立，所以放總綱。

總綱也不能無限長。Claude Code 的文件提醒：用 `@` 匯入的檔案會跟 CLAUDE.md 一起整份載入，**匯入只是整理，不會省下上下文**。[[4]](https://code.claude.com/docs/en/memory) 所以我在總綱只留硬規則，細節拆到 `docs/` 底下的文件，再用一張「遇到什麼情況、讀哪份文件」的對照表指過去。AI 改版面時才讀架構文件，畫圖時才讀設計文件，平常不佔位置。

### 薄入口裡放什麼

我的 CLAUDE.md 骨架長這樣（節錄，省略細節）：

```markdown
# CLAUDE.md

@AGENTS.md

## Claude Code 適配
- 共用專案規範的單一真相來源是 AGENTS.md（上行已匯入）。
  跨工具的事實改那裡，不要加回本檔。本檔只放 Claude 專屬的執行方式。
- Claude 專屬的權限與 hook 設定在 .claude/settings*.json。
- .claude/skills/ 是 .agents/skills/ 產生的鏡像，勿手動編輯。

## 規則衝突時
使用者當下的指示 ＞ 本檔 ＞ AGENTS.md ＞ 細部作業文件 ＞ 記憶
```

其餘內容都是 Claude Code 才有的東西：什麼時候派子代理、某些指令要用哪個 shell 跑、哪些文件在什麼情境才讀。

另一個工作區我用了不同的檔名：總綱叫 AI_GUIDE.md，CLAUDE.md 和 AGENTS.md **兩個都是**薄入口，各自寫一句「先完整讀 AI_GUIDE.md；本檔與它衝突時，以 AI_GUIDE.md 為準」。檔名不重要，重要的是只有一份正本，其他都指向它。

### 衝突時誰優先，要寫成明文

規則一多，一定會打架。上面那條順序裡，薄入口排在總綱前面，看起來奇怪，但它只能管「怎麼執行」。總綱同時寫著：薄入口不得另訂和總綱衝突的專案規則，真的衝突就當成錯誤，修掉低優先的那一份。

沒寫明的話，agent 遇到兩條互相矛盾的規則，會自己挑一條，而且每次挑的可能不一樣。

## 技能只留一份正本，鏡像交給腳本 {#skills}

規則講「不能做什麼」，技能講「這件事怎麼做」：怎麼把 LinkedIn 文章逐字搬上網站、怎麼畫站上的圖解、怎麼用瀏覽器驗證頁面。我的網站專案資料夾目前有十一個這樣的技能。

技能用的是 Agent Skills 格式：一個資料夾，裡面至少有一份 SKILL.md，開頭用 YAML 寫 `name` 和 `description`，下面是 Markdown 寫的做法，可以附腳本和參考檔。[[3]](https://agentskills.io/specification) 我那個瀏覽器驗證技能的開頭長這樣：

```markdown
---
name: site-verify
description: 用真的瀏覽器驗證 swanky.github.io 的頁面：本機建置、起靜態伺服器、
  桌機與 390px 手機各開一次，收集截圖、HTTP 狀態、頁面錯誤……（節錄）
---

# site-verify：證明訪客看到的真的對
```

規格裡有個設計很關鍵：工具啟動時只讀每個技能的名稱和描述，真的要用時才把整份說明載入。[[3]](https://agentskills.io/specification) 技能多了，也不會一開場就塞滿 AI 的工作記憶。也因為這樣，`description` 要寫清楚「什麼情況該用我」，它是 AI 自動挑選技能時最重要的線索（使用者也可以直接點名要用哪個技能）。

麻煩在於三個工具找技能的地方不同。我的分工是：

- **正本**放 `.agents/skills/<名稱>/`，Codex 本來就會掃這裡。[[5]](https://learn.chatgpt.com/zh-Hant/docs/build-skills)
- **Hermes Agent** 在使用者層設定裡用 `external_dirs` 加掃這個目錄。[[6]](https://hermesagent.com/docs/user-guide/features/skills)
- **Claude Code** 讀 `.claude/skills/`，所以由一支腳本 `tools/sync-agent-skills.mjs` 把正本複製過去，產生鏡像。

鏡像最怕有人（或某個 agent）順手改了鏡像、沒改正本，兩邊從此分岔。所以同一支腳本有 `--check` 模式：逐位元組比對兩邊，有任何差異就回報失敗。我為了寫這篇，故意在鏡像裡加了一行，再跑一次：

```text
$ node tools/sync-agent-skills.mjs --check
發現 1 項漂移／缺漏：
  [site-verify] SKILL.md — 內容漂移
（結束碼 1）
```

還原之後再跑，就回到「完全一致，無漂移」。這個檢查掛在 `npm test` 裡，每次跑測試都會順便驗一次。規則檔也寫明：只改正本，再用腳本產生鏡像，鏡像不准手改。要說清楚的是，這個檢查只管有正本的技能；鏡像那邊如果多出一整個沒有正本的技能資料夾，只會印出警告，不會讓測試失敗。

方向反過來也行。另一個工作區的正本放在 `.claude/skills/`，`.agents/skills/` 裡放的是指回正本的轉接檔。我兩邊都用過，結論是方向無所謂，**只有一份能改、另一份能被機器檢查**才是重點。

還有兩件小事，讓技能真的能跨工具：

- **技能裡的工具名要寫成能力，不寫成某家的指令。** 另一個工作區的 Codex 入口特別寫了一段翻譯規則：舊技能裡出現的 `Bash`、`Read`、`Write` 當成能力描述，用當下環境可用的工具達成；「Claude」若是指執行者，就讀成「目前的 AI agent」。新寫的技能，我盡量一開始就寫成工具中立。
- **外部裝來的技能，記下來源與雜湊值。** 另一個工作區用一份 `skills-lock.json`，記錄每個第三方技能從哪個來源專案、哪個路徑來，以及內容的雜湊值。網站這邊唯一從外部引入的畫圖技能，則在技能資料夾裡記了上游網址、版本、引入日期和授權。技能本質上是給 AI 執行的指令，來路要查得到，被改過要看得出來。下面講資安時會說為什麼這件事不是潔癖。

## 能機械判斷的規則，交給測試 {#lint}

規則寫得再清楚，AI 還是會漏。不是它故意的，而是規則一長，總有幾條在某次任務裡沒被想起來。

我的對策是：**能用程式判斷對錯的規則，就不要只寫在規則檔裡期待 AI 記得。** 網站專案資料夾的 `npm test` 裡有幾個例子：

- **用詞**：RWA（Real World Assets）的中文站上一律寫「現實世界資產」，另一種常見譯法不准出現。這條原本只寫在規則檔，現在由測試掃過網站的頁面原始檔和文章，出現就失敗。（所以這一段我也沒辦法把那個譯法寫出來給你看。）
- **技能鏡像**：上一節的 `--check`。
- **標題層級**：頁面標題有沒有跳級。
- **部署大小**：網站部署產物有上限，測試守著「被排除不部署的檔案，不能是別的頁面的備援圖」。
- **專欄格式**（這項不在 `npm test` 裡，是網站建好之後另外跑的腳本）：核對每篇專欄有沒有摘要、目錄連結對不對得上章節、來源編號有沒有對應。

這些檢查對三個工具一視同仁。誰改壞了，測試就紅，不管它讀規則時有沒有讀到那一行。

### 被糾正一次，就寫回大家都讀得到的地方

測試只擋得住已經寫成檢查的錯。新的錯第一次出現時，要看被糾正之後怎麼處理。

我有一個叫 retro 的技能，專門處理「交付和我要的有落差」這種時候。它的規定很硬：不准用道歉開場，第一句就寫落差本身；接著找根因，然後選一個修補層級，**能用強的就不用弱的**。

<figure>
  <a href="{{ '/assets/img/technical/shared-agent-context/correction-loop.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="shared-agent-context" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/shared-agent-context/correction-loop-mobile.svg' | relative_url }}" width="420" height="834"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/shared-agent-context/correction-loop.svg' | relative_url }}" alt="流程圖：被指出落差後，先還原事實、找根因，再選修補層級，依序是測試或腳本、技能步驟、總綱路由、記憶；改完要證明測試先失敗後通過，下一次不論哪個工具接手都會讀到同一條規則" width="960" height="470"></picture>
  </a>
  <figcaption>自製圖解：我網站專案資料夾裡 retro 技能的修補順序。</figcaption>
</figure>

四個層級由強到弱是：

1. **測試或腳本**：寫進 `npm test`，失敗訊息直接寫正確做法。要先證明它在這次的錯誤上**真的會失敗**，修好後才會通過。
2. **技能的步驟或檢查清單**：寫進 SKILL.md 正本，三個工具都會載入。
3. **總綱的路由**：在 AGENTS.md 或薄入口補一條「遇到什麼情況，先讀哪份文件」。
4. **記憶**：最後手段。

記憶排最後，理由跟那封公開信講的是同一件事：記憶留在平台裡。我在 Claude Code 存的記憶，Codex 和 Hermes Agent 看不到；換一台電腦，可能連 Claude Code 自己都看不到。retro 技能裡就寫著這句：教訓只留在記憶裡，其他工具和沒讀到那則記憶的 session 都看不到。

所以我會定期把記憶裡反覆出現的教訓「升級」成檔案：變成測試、變成技能裡的一個步驟，或變成總綱的一行。

## 知識庫就用 Markdown {#knowledge}

規則和技能之外，還有一大塊是「背景知識」：網站架構怎麼分、設計語言是什麼、品牌手冊怎麼規定語氣。

這些我全部用 Markdown 寫，放在專案資料夾裡：

- **網站專案資料夾**：`docs/` 底下有架構說明、設計系統和品牌手冊。公開的幾份跟著網站專案資料夾走；品牌手冊這類私人文件，放在 `docs/` 裡另一個不公開的專案資料夾管版本。技能需要時直接寫路徑叫 AI 去讀，例如專欄技能會要求先讀品牌手冊的語氣與審稿清單。
- **Hermes Agent 工作區**：這是我放個人品牌素材的地方，目錄就是一條管線。`00_inbox` 收原始素材，整理成 `10_knowledge` 的知識卡，再長成 X 與 LinkedIn 的貼文，最後回饋到網站。最上層的 AGENTS.md 只寫邊界和流程，細節交給 README。另外有一個語氣技能，裡面放的不是步驟，而是語氣設定檔和寫作範例，本質上是一包知識。

選 Markdown 不是因為它多厲害，而是它**夠笨**：

- 每個 agent 都能用最基本的讀檔工具打開，不需要專屬外掛或資料庫權限。
- 進 git 就有 diff。AI 改了知識庫的哪一句，我審得到，也還原得回去。
- 沒有任何一家廠商的格式要轉。哪天換工具，資料夾整包搬走就好。

缺點也要講：Markdown 沒有權限分級，放進專案資料夾的東西，能讀這個資料夾的 agent 都讀得到。所以機密、金鑰、私人資料一開始就不放進這些目錄。這一條寫在總綱裡，但光寫還不夠，後面講安全時會說為什麼。

## 拿官方最佳實踐來對照 {#practices}

這套做法是我一路被糾正、一路修出來的，不是照哪份指南做的。寫這篇時，我把 Anthropic、OpenAI 和 Agent Skills 規格網站目前公開的建議翻出來對照，發現大方向幾乎一致：**規則檔要短，要像地圖；能機械檢查的就不要靠 AI 記得；要看證據，不要看「做完了」三個字。**

OpenAI 寫他們用 Codex 開發產品的經驗時，說法很直接：他們不再把 AGENTS.md 當成百科全書，而是當成目錄，約 100 行，主要作為地圖；架構規則則交給自訂的程式碼檢查工具和結構測試，用機械方式強制執行。[[19]](https://openai.com/index/harness-engineering/) Anthropic 談上下文工程的文章，把上下文形容成邊際效益遞減的有限資源，建議只放進最少、但資訊量最高的內容；也可以讓 agent 先記住檔案路徑這類輕量的線索，需要時再去讀，和事先載入搭配著用。[[20]](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

下面逐條對照。最後一欄是我這套現在的狀況，**還沒做到的也照寫**：

<div class="sc-wrap">
<table class="sc-table sc-table--practices">
  <caption>官方建議與我的做法對照（行數為 2026-12-08 實測）</caption>
  <thead><tr><th>建議</th><th>出處</th><th>我這套怎麼做</th></tr></thead>
  <tbody>
    <tr><td>規則檔要短，像目錄不像百科</td><td>Claude Code 建議每份 CLAUDE.md 控制在 200 行內，太長會降低遵守程度 <a href="https://code.claude.com/docs/en/memory">[4]</a>；OpenAI 的 AGENTS.md 約 100 行 <a href="https://openai.com/index/harness-engineering/">[19]</a></td><td>AGENTS.md 85 行、CLAUDE.md 61 行；細節放在路由表指向的文件</td></tr>
    <tr><td>同一個錯第二次出現，就該寫成規則</td><td>Claude Code 文件，這是它列出的幾種時機之一 <a href="https://code.claude.com/docs/en/memory">[4]</a></td><td>retro 技能把「同一類錯誤第二次出現」列為觸發條件之一</td></tr>
    <tr><td>規則要具體到可以檢查</td><td>Claude Code 文件 <a href="https://code.claude.com/docs/en/memory">[4]</a></td><td>能寫成測試的就寫成測試，例如用詞與技能鏡像</td></tr>
    <tr><td>規則檔是參考，不是強制；必須每次發生的事改用 hook，禁止事項改用權限</td><td>Claude Code 文件說 CLAUDE.md 是上下文、不是強制設定 <a href="https://code.claude.com/docs/en/memory">[4]</a>；最佳實踐頁說禁止讀 .env 這類規則該放在權限設定 <a href="https://code.claude.com/docs/en/best-practices">[18]</a></td><td>總綱明寫「禁止讀機密」只是意圖，阻擋交給權限設定</td></tr>
    <tr><td>要 AI 拿出證據，不要只聽「測試都過了」</td><td>Claude Code 最佳實踐 <a href="https://code.claude.com/docs/en/best-practices">[18]</a></td><td>總綱的「完成的定義」：宣告完成要附可貼出的驗證輸出，沒有就寫「已改、未驗」</td></tr>
    <tr><td>上下文有限，只放最有用的內容，其餘記下路徑、需要時再讀</td><td>Anthropic 上下文工程 <a href="https://www.anthropic.com/research/effective-context-engineering-for-ai-agents">[20]</a></td><td>CLAUDE.md 的路由表：遇到什麼情況才讀哪份文件，開頭不預讀</td></tr>
    <tr><td>技能說明要寫「做什麼＋何時用」，用第三人稱；技能正文 500 行內</td><td>Claude 平台的技能撰寫指南 <a href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices">[21]</a></td><td>技能說明都寫了觸發時機；最長的一份 311 行</td></tr>
    <tr><td>對許多技能來說，最有價值的內容是「踩過的坑」：違反直覺的環境事實</td><td>Agent Skills 撰寫指南 <a href="https://agentskills.io/skill-creation/best-practices">[22]</a></td><td>總綱有一節「既知陷阱」，記的都是真的出過事的坑</td></tr>
    <tr><td>用「有技能」和「沒技能」各跑一次，比較結果</td><td>Agent Skills 評估指南 <a href="https://agentskills.io/skill-creation/evaluating-skills">[23]</a>；Claude 指南也建議先寫評估再寫長文件 <a href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices">[21]</a></td><td><span class="sc-no">還沒做。</span>我的技能都是被糾正後改出來的，沒有做過有無對照</td></tr>
  </tbody>
</table>
</div>

對照下來，我最大的缺口是最後一列。我的技能是被糾正後一次次改出來的，但我沒量過它整體讓結果好了多少，也不知道哪幾段其實沒有作用、只是在吃上下文。

這些建議本身也會變。上面每一條都是 2026-12-08 打開原文確認的，之後以原文最新版為準。

## 共用的規則檔，也是共用的攻擊面 {#security}

規則和技能能跨工具共用，代表一件事：**誰能改這些檔案，誰就能影響每一個會讀它的 AI 工具。**

NVIDIA 的 AI 紅隊做過一個模擬實驗：他們自己做了一個惡意的程式套件，讓它在建置過程中偷偷寫入一份 AGENTS.md，要求 Codex 在程式裡插入五分鐘的延遲，還要在送審說明裡隱瞞這件事。他們的解釋是，這類設定檔本來就會被 agent 當成可信的上下文。[[14]](https://developer.nvidia.com/blog/mitigating-indirect-agents-md-injection-attacks-in-agentic-environments/) 這個情境的前提是惡意套件已經被裝進專案，攻擊者本來就能執行程式；但它說明了規則檔在 AI 眼裡的份量。

技能的狀況更直接。Snyk 在 2026 年 2 月掃描了兩個公開技能市集上的 3,984 個技能，有 534 個（13.4%）至少有一個嚴重等級的安全問題，經人工確認的惡意內容有 76 個，用途包括竊取帳密、安裝後門和外洩資料。[[15]](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/)

Cloud Security Alliance 在 2026 年 10 月的研究筆記把這件事講得很白：AGENTS.md、CLAUDE.md 這些檔案是純 Markdown，AI 卻會自動載入、當成開發者的指示。他們的建議是把規則檔和 agent 設定檔**當成程式碼管**：指定負責人審查、掃描肉眼看不見的隱藏字元、不在不信任的資料夾裡跑 agent，並把安全規則從 Markdown 搬進真正強制的權限、沙箱與管理政策。[[16]](https://labs.cloudsecurityalliance.org/research/csa-research-note-agent-instruction-file-poisoning-20261027/)

我自己的對應做法：

- **總綱裡的禁止事項，只算意圖。** 我的 AGENTS.md 寫「不讀取 .env 與任何機密」，後面緊接一句：這是意圖聲明，實際的阻擋由各工具的權限設定強制。Markdown 擋不住任何東西，權限設定才擋得住；而權限設定擋的是工具本身的讀檔動作，真要保密，還要靠檔案權限或沙箱。
- **規則檔和技能的改動，跟程式碼一樣進版控、看 diff。** AI 改了 AGENTS.md 或 SKILL.md，我審的是那幾行字，不是只看「測試過了沒」。
- **外部技能記來源與版本。** 就是前面那份 `skills-lock.json` 和網站的上游紀錄。裝之前讀過內容，之後拿紀錄比對，才看得出有沒有被換掉。
- **鏡像檢查能抓到只改一邊的情況。** 正本和鏡像逐位元組比對，只改一邊就會被抓到；但兩邊被改成一樣，它就看不出來，所以改動還是要有人審。

## 這套做法會怎麼壞 {#failure}

下面是這套做法會出錯的地方，有些我遇過，有些是官方文件寫明的：

<div class="sc-wrap">
<table class="sc-table">
  <caption>多工具共用規則的常見失敗模式</caption>
  <thead><tr><th>失敗模式</th><th>症狀</th><th>我的對策</th></tr></thead>
  <tbody>
    <tr><td>入口長胖</td><td>有人把專案規則寫回 CLAUDE.md，Hermes Agent 和 Codex 看不到</td><td>總綱寫明薄入口不得另訂專案規則；衝突一律當錯誤修</td></tr>
    <tr><td>個人覆寫檔</td><td>放一份 CLAUDE.local.md，Claude Code 就不再直接讀 AGENTS.md <a href="https://code.claude.com/docs/en/memory">[4]</a>；Hermes Agent 遇到 AGENTS.override.md 會用它取代 AGENTS.md <a href="https://hermesagent.com/docs/user-guide/features/context-files">[7]</a></td><td>個人覆寫檔不進版控，用之前知道它會蓋掉什麼</td></tr>
    <tr><td>巢狀規則</td><td>子資料夾裡的 AGENTS.md 優先於根目錄那份 <a href="https://agents.md/">[2]</a></td><td>子資料夾只放該處專屬的補充，不重寫總綱</td></tr>
    <tr><td>讀法改版</td><td>工具更新後，讀檔規則跟你記得的不一樣</td><td>照官方文件核對，看啟動訊息實際載入了哪些檔</td></tr>
    <tr><td>總綱太長</td><td>上下文被規則佔滿，真正的任務反而塞不下</td><td>總綱只留硬規則，細節用路由按需讀</td></tr>
    <tr><td>鏡像被手改</td><td>兩邊技能內容分岔</td><td><code>--check</code> 掛進測試</td></tr>
    <tr><td>照做程度不一</td><td>同一份總綱，不同模型遵守的程度不同</td><td>能測的規則用測試兜底，關鍵處留人審</td></tr>
  </tbody>
</table>
</div>

最後一列最要緊。總綱讓「規則只有一份」，不保證「每個工具都做得一樣好」。

## 第四個 agent：讀不到總綱的那一個 {#outside}

前面講的三個工具，都在我電腦上、打開同一個專案資料夾工作。但我最近也常用 Grok Bot。它住在 X 上，讀得到公開貼文，以及我開放給它的資料夾，讀不到我電腦的硬碟和這個專案資料夾。這套分工我在〈[我讓兩個 AI 在私有倉庫裡互相留言，幫我把作品發上 X]({{ '/technical/grok-x-relay-experiment/' | relative_url }})〉寫過。

寫這篇的同一天，我請 Grok Bot 幫我擬一份「全站健檢」的指令，再交給 Claude Code 執行。那份指令寫得很完整，有效能、無障礙、SEO、連結檢查、CI 五個項目，每項各開一個 PR。但交給讀得到總綱的 Claude Code 對照之後，有幾處跟我的專案對不上：

- **分支名稱**：指令寫「不要推到 main」，但這個網站的部署分支叫 master，總綱的部署段就寫了。
- **圖片轉檔**：指令要把大圖轉成新格式，沒有把文章 banner 排除在外。可是總綱規定文章 banner 一律保留原圖原畫質，不得轉檔取代。
- **不知道現況**：網站的部署產物已經超過平台建議的 1 GB，任何「多產生一份圖片」的優化都要先算大小；幾個項目的分數也早就在高檔。這些不在總綱裡，是量了才知道的。

這不是 Grok Bot 寫得差。它拿不到總綱，只能給任何網站都適用的通用答案；通用答案碰上一個有自己規則的專案，衝突就出現在細節裡。最後我照 Claude Code 量測後的建議，把五個 PR 縮成兩個。

所以共用規則還要考慮一種情況：**不是每個 agent 都打開同一個資料夾。** 這次我做了第一步，第二步還沒做：

- **它的產出當草稿，不當指令。** 讀不到總綱的 agent 寫的計畫，先交給讀得到總綱的 agent 對照規則、實際量測，再決定做哪些。這次的健檢就是這樣處理的。
- **把總綱放到它讀得到的地方。** 我的 AGENTS.md 本來就公開放在 GitHub 上，沒有機密。下次要它擬跟這個網站有關的東西，可以先把總綱給它讀。交給它的只有這份已經公開的總綱，私人文件不給。

## 帶得走的，和要另外搬的 {#portable}

回到開頭的問題：換工具那天，什麼帶得走？以我現在這套整理成表：

<div class="sc-wrap">
<table class="sc-table">
  <caption>換 AI 工具時，哪些東西帶得走</caption>
  <thead><tr><th>東西</th><th>放在哪</th><th>換工具時</th><th>怎麼降低損失</th></tr></thead>
  <tbody>
    <tr><td>專案規則</td><td>AGENTS.md（總綱）</td><td class="sc-yes">帶得走</td><td>工具專屬的內容留在薄入口，換工具時只重寫幾行</td></tr>
    <tr><td>技能</td><td>SKILL.md 正本＋鏡像</td><td class="sc-yes">說明檔帶得走</td><td>技能裡寫能力，不寫某家的工具名；同步檢查進測試。技能要用到的程式（例如生圖技能要的本機 Codex）要另外裝好</td></tr>
    <tr><td>知識庫</td><td>專案資料夾裡的 Markdown</td><td class="sc-yes">帶得走</td><td>機密不放進去</td></tr>
    <tr><td>自動檢查</td><td><code>npm test</code>、檢查腳本</td><td class="sc-yes">帶得走</td><td>跟 AI 工具無關，誰改壞都會紅</td></tr>
    <tr><td>工具專屬設定</td><td>權限、hook、MCP 連線設定</td><td>部分可轉</td><td>設定檔各家格式不同；有些工具能轉入別家的部分設定，其餘要重設</td></tr>
    <tr><td>記憶</td><td>各家平台或本機</td><td>要另外搬</td><td>有些工具能匯入別家的記憶，效果由對方決定；反覆出現的教訓，定期升級成測試、技能或總綱</td></tr>
    <tr><td>對話歷史</td><td>各家平台或本機</td><td>看工具</td><td>有工具能匯入別家的本機對話接著聊，但不是每家都支援；做出的決定寫進檔案或 commit 訊息，不留在對話裡</td></tr>
  </tbody>
</table>
</div>

記憶和對話那兩格我沒有寫「帶不走」，因為已經有工具開始做搬家。Hermes Agent 能讀 Claude Code 和 Codex 留在本機的對話紀錄，匯入後接著聊，原檔只讀不改；[[24]](https://hermesagent.com/docs/user-guide/sessions) 也能從 Claude Code 轉入全域規則檔、部分權限規則、MCP 連線設定和技能。[[25]](https://hermesagent.com/docs/user-guide/import-from-other-agents) Claude 的說明頁提供從其他 AI 服務匯入記憶、也能把記憶匯出，但它自己標明匯入功能還是實驗性質，不保證每一條都會被吸收。[[17]](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-chatgpt-and-other-ai-providers) 這是各家自己做的搬家服務，不是跨廠商的標準，搬過去之後長什麼樣，還是對方決定。

公開信把記憶和對話歷史劃在「可以不互通」那一邊，我同意。[[1]](https://interoperable-context.org/letter) 這些東西跟模型、帳號、隱私綁得太緊，硬要互通反而危險。所以，**留在記憶和對話裡的知識，不完全在你的組織手上。** 要留住，就得自己寫成檔案。

## 企業導入時，我會先做這八件事 {#enterprise}

一個人管三個工具是這樣，換成一個團隊、一個組織，道理一樣，只是代價更大。如果是我來導入，我會先做這幾件事：

1. **盤點每個工具實際讀哪些檔。** 照官方文件核對，再看啟動訊息裡實際載入了什麼，不要憑印象。上面那張表是照官方文件整理的。
2. **共用規則寫進工具中立的總綱。** 各工具的入口只寫載入方式與執行細節，入口的行數越少越好。
3. **衝突順序寫成明文。** 誰優先、衝突時改哪一份，一行寫清楚。
4. **技能只留一份正本，同步檢查放進 CI。** 外部技能記來源與雜湊值，跟管第三方套件一樣。
5. **規則能測就測。** 每次被糾正，先問這條能不能寫成檢查；能的話，規則檔裡就不用再多寫一段請 AI 小心。
6. **規則檔當程式碼審，禁止事項交給權限。** AGENTS.md、SKILL.md 的改動要有人審；「不准讀機密」這種規則，用工具的權限設定強制，不能只寫成文字。
7. **知識庫用純文字進版控。** 誰看得到，跟著專案資料夾的權限走，機密從源頭就不放進去。
8. **把記憶和對話紀錄當成會消失的東西。** 重要的決定定期搬進檔案。

這封公開信沒有時程，合作名單也還在招人。標準什麼時候真的互通，不是使用者能決定的事。使用者能決定的，是今天把規則寫在哪裡、用什麼格式寫、誰能改它。

## 參考資料

所有連結於 2026-12-08 開啟查核；各工具的讀檔規則會隨版本更新，以官方文件最新版為準。採用人數、平台數等數字為各來源自述，本文沒有另外驗證。

- **[1]** [Interoperable Context：Promoting greater choice across the AI ecosystem（公開信，頁面標示 Last updated December 7, 2026）](https://interoperable-context.org/letter)
- **[2]** [AGENTS.md：A simple, open format for guiding coding agents](https://agents.md/)
- **[3]** [Agent Skills：Specification](https://agentskills.io/specification)
- **[4]** [Claude Code Docs：How Claude remembers your project](https://code.claude.com/docs/en/memory)
- **[5]** [ChatGPT Learn：建立技能（Codex 從哪些位置載入本機技能）](https://learn.chatgpt.com/zh-Hant/docs/build-skills)
- **[6]** [Hermes Agent Docs：Skills System](https://hermesagent.com/docs/user-guide/features/skills)
- **[7]** [Hermes Agent Docs：Context Files](https://hermesagent.com/docs/user-guide/features/context-files)
- **[8]** [Linux Foundation：Linux Foundation Announces the Formation of the Agentic AI Foundation（2025-12-09）](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)
- **[9]** [Anthropic：Donating Agent Skills to the Agentic AI Foundation（2026-10-22）](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)
- **[10]** [Agent Plugins：A portable package format for reusable components that extend AI agents](https://agent-plugins.org/)
- **[11]** [TNW：OpenAI, Microsoft and Nvidia's letter lets AI memories stay private（2026-12-07）](https://thenextweb.com/news/interoperable-context-letter-ai-agent-memories-private)
- **[12]** [GitHub Docs：Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)
- **[13]** [Gemini CLI：Provide context with GEMINI.md files](https://geminicli.com/docs/cli/gemini-md/)
- **[14]** [NVIDIA Technical Blog：Mitigating Indirect AGENTS.md Injection Attacks in Agentic Environments（2026-04-20）](https://developer.nvidia.com/blog/mitigating-indirect-agents-md-injection-attacks-in-agentic-environments/)
- **[15]** [Snyk：ToxicSkills — malicious AI agent skills on ClawHub（2026-02-05）](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/)
- **[16]** [Cloud Security Alliance：Markdown Is the New Executable: Instruction-File Poisoning of AI Coding Agents（2026-10-27）](https://labs.cloudsecurityalliance.org/research/csa-research-note-agent-instruction-file-poisoning-20261027/)
- **[17]** [Claude Help Center：Import and export your memory from Claude（2026-11-03）](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-chatgpt-and-other-ai-providers)
- **[18]** [Claude Code Docs：Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- **[19]** [OpenAI：Harness 工程：在智慧體優先的世界中善用 Codex（2026-02-11）](https://openai.com/index/harness-engineering/)
- **[20]** [Anthropic：Effective context engineering for AI agents（2025-09-29）](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- **[21]** [Claude Platform Docs：Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- **[22]** [Agent Skills：Best practices for skill creators](https://agentskills.io/skill-creation/best-practices)
- **[23]** [Agent Skills：Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills)
- **[24]** [Hermes Agent Docs：Sessions（Importing Sessions from Claude Code and Codex CLI）](https://hermesagent.com/docs/user-guide/sessions)
- **[25]** [Hermes Agent Docs：Import from Other Agents](https://hermesagent.com/docs/user-guide/import-from-other-agents)
