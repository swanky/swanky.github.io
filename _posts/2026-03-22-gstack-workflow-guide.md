---
title: "gstack 教學：把 Claude Code 變成完整的 AI 開發工作流"
seo_title: "gstack 教學與用法：先學三個指令，哪些舊指令已退役（2026 年 12 月版）"
date: 2026-03-22 00:00:00 +0000
last_modified_at: 2026-12-27
categories: [claude-code]
layout: article
nav_active: education
cover_image: /assets/img/linkedin/gstack-workflow-guide.jpg
hero_image: true
related_posts:
  - pstack-six-skills-workday
  - matt-pocock-skills-ai-coding-workflow
  - fable-field-guide
description: "依 gstack v1.115.0.0 更新：安裝、先學的三個指令、三條工作流、五個退役指令現在改說哪句話，附官方自己的比較成績與八張圖解。"
keywords: gstack,gstack 教學,gstack 用法,Claude Code,AI工作流,開發流程,AI工具,AI學習,office-hours,autoplan,review,gstack-ship,cso,land-and-deploy,史旺基,Swanky Studio
cover_alt: "夜裡的工坊，洞洞板上有幾個發光的工具空框。史旺姬拿著放大鏡回頭看，一個小機器人抱著裝了鐵鎚和鋸子的木箱走開，另一個站在桌上舉手歡呼。"
cta_context: agentic
mid_cta: false  # 自動插入的位置會落在章節標籤和標題中間，改在「值不值得裝」前面手動放
tags: ["gstack", "Claude Code"]
extra_head: |
  <link rel="stylesheet" href="/assets/css/article-fx.css?v=20261224">
  <link rel="stylesheet" href="/assets/css/article-kit.css?v=20261226">
  <link rel="stylesheet" href="/assets/css/gstack-guide.css?v=20261227">
  <script src="/assets/js/article-fx.js?v=20261224" defer></script>
  <script src="/assets/js/article-kit.js?v=20261226" defer></script>
  <script src="/assets/js/gstack-guide.js?v=20261227" defer></script>
---

2026 年 12 月 25 日，gstack 一次刪掉三個指令。其中的 `/qa`，這篇文章上一版還排在「新手最推薦先熟的 5 顆」裡。[[1]](https://github.com/garrytan/gstack/releases/tag/v1.115.0.0)

刪的理由很直接：官方拿藏了錯的小程式來比，一邊用 `/qa`，一邊不裝 gstack、直接請同一個模型測。藏進去的錯，兩邊抓到一樣多；用指令要花大約兩倍的時間和錢。[[2]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/cut-skills.md)

所以這次更新改得比較多。教學的內容都還在，退役的指令也留著說明，旁邊寫了現在該說哪一句話。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>gstack 是什麼</strong>：一套把 Claude Code 變成「有工序、有守門員、有驗證習慣」的工作流技能包——從規劃、審查到出貨，每個階段有專屬指令。</li>
    <li><strong>安裝</strong>：把 repo 複製到 <code>~/.claude/skills/gstack</code>，進去跑一次 <code>./setup</code> 就好（<a href="#安裝方式">完整指令見安裝那節</a>；Windows 需另裝 Node.js）。現在預設只裝 9 個核心指令，其他要用再加。</li>
    <li><strong>新手先練 3 個</strong>：<code>/office-hours</code>（動手前把題目問清楚）、<code>/review</code>（merge 前審查）、<code>/gstack-ship</code>（送出）。工程大一點，再加 <code>/autoplan</code> 把規劃一次做完。</li>
    <li><strong>五個指令已經退役</strong>：<code>/qa</code>、<code>/qa-only</code>、<code>/design-review</code>、<code>/cso</code>、<code>/investigate</code>。官方拿它們跟「直接用說的」比，沒有比較好，就刪了。<a href="#swap">現在改說哪句話，看這張表</a>。</li>
    <li><strong>最大誤區</strong>：把它當一包超大 prompt——它的價值在節奏與分工，不在單顆指令多神。</li>
    <li><strong>版本提醒</strong>：本文對照 gstack v1.115.0.0（2026 年 12 月 25 日）。看過舊版的人，直接看 <a href="#dec-2026">12 月更新的六件事</a>。團隊導入官方推薦 <code>./setup --team</code>，不要再把整包複製進 repo；程式會送到哪裡，<a href="#2-讓團隊一起用改用-team-mode不要再複製整包">裝之前先看這段</a>。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part">
      <span class="article-toc-part-title">先搞懂它是什麼</span>
      <ol class="article-toc-items">
        <li><a href="#map">先看全貌：從想法到上線的九站</a></li>
        <li><a href="#什麼是-gstack">什麼是 gstack</a></li>
        <li><a href="#為什麼-gstack-值得學">為什麼值得學</a></li>
        <li><a href="#gstack-適合誰">適合誰</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">裝起來</span>
      <ol class="article-toc-items">
        <li><a href="#安裝前你要先知道的事">安裝前你要先知道的事</a></li>
        <li>
          <a href="#安裝方式">安裝方式</a>
          <span class="article-toc-sub">
            <a href="#1-安裝到你的-claude-code-全域技能目錄">全域安裝</a>
            <a href="#2-讓團隊一起用改用-team-mode不要再複製整包">團隊模式</a>
            <a href="#3-其他-agent-也能用">其他 agent</a>
            <a href="#4-windows-使用者一定要知道的一條">Windows 注意</a>
            <a href="#packs">七個選裝包</a>
          </span>
        </li>
        <li><a href="#claudemd-要怎麼寫">CLAUDE.md 要怎麼寫</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">學會怎麼用</span>
      <ol class="article-toc-items">
        <li>
          <a href="#先理解-gstack-的四大層次">先理解四大層次</a>
          <span class="article-toc-sub">
            <a href="#審查類太多了該用哪一顆">該用哪一顆 review</a>
          </span>
        </li>
        <li>
          <a href="#核心-skill-詳解新手最先該學的-8-顆">核心 skill 詳解：八種情境</a>
          <span class="article-toc-sub">
            <a href="#1-office-hours先把問題問對">/office-hours</a>
            <a href="#2-plan-ceo-review幫你砍-scope也幫你找到更值得做的版本">/plan-ceo-review</a>
            <a href="#3-plan-eng-review最值得養成習慣的一顆">/plan-eng-review</a>
            <a href="#4-plan-design-review避免做出-ai-味很重的-ui-規格">/plan-design-review</a>
            <a href="#5-review不是看有沒有過測試而是看會不會上線爆">/review</a>
            <a href="#6-qa讓-ai-真的去測你的-app">/qa（已退役）</a>
            <a href="#7-investigate沒有調查就不要亂修">/investigate（已退役）</a>
            <a href="#8-guardfreeze給-ai-上護欄">/guard、/freeze</a>
          </span>
        </li>
        <li>
          <a href="#你最該照著走的三條工作流">三條工作流</a>
          <span class="article-toc-sub">
            <a href="#工作流-a新功能開發">A 新功能</a>
            <a href="#工作流-b改高風險模組">B 高風險模組</a>
            <a href="#工作流-c純前端--ui-優化">C 前端 UI</a>
          </span>
        </li>
        <li><a href="#新手實戰範例用-gstack-做一個會員分級功能">實戰範例：會員分級</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">值不值得裝</span>
      <ol class="article-toc-items">
        <li><a href="#score">官方自己比過的成績</a></li>
        <li><a href="#swap">五個退役指令，現在說哪句話</a></li>
        <li><a href="#try-it">拿自己的專案比一次</a></li>
        <li><a href="#our-case">這個網站的做法，與怎麼移除</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">新版變化與實務建議</span>
      <ol class="article-toc-items">
        <li><a href="#dec-2026">2026 年 12 月更新：開始往下拿</a></li>
        <li><a href="#2026-年-8-月更新這半年多出來的東西">2026 年 8 月更新：新增了什麼</a></li>
        <li><a href="#gstack-最容易踩的坑">最容易踩的坑</a></li>
        <li><a href="#新手最推薦先熟的-5-顆">練熟三個之後的五個習慣</a></li>
        <li><a href="#常見問題">常見問題</a></li>
        <li><a href="#我的實務建議把-gstack-當成團隊開發規範">當成團隊開發規範</a></li>
        <li><a href="#結語">結語</a></li>
        <li><a href="#參考來源">參考來源</a></li>
      </ol>
    </li>
  </ol>
</nav>

<p class="article-update-note">本文 2026 年 3 月首次發表，8 月 8 日更新過一次。2026 年 12 月 27 日對照 gstack v1.115.0.0 重新核對，更新了指令的現況、安裝方式與支援的工具，補上官方自己的比較結果和八張圖。</p>

很多人第一次接觸 Claude Code 時，會把它當成一個很會寫程式的聊天視窗。這樣用不是不行，但常常會遇到同樣幾個問題：

- 前面需求沒想清楚就開始做
- 做到一半 scope 越長越歪
- 程式碼能跑，但結構、測試、邊界條件沒顧好
- UI 看起來像能用，實際互動一測就破功
- merge 前沒人幫你當最後一道守門員

**gstack** 的價值，就在於它不是單一 prompt，也不是一包零散工具，而是一套把 AI 開發流程角色化、階段化的工作流。官方 repo 一開始把它描述為 Garry Tan 的 Claude Code 設定，包含多個具明確分工的 skills，從產品思考、工程規劃、設計審查、PR review、QA 到 release 文件同步，都有對應的 slash commands。現在的說法更短：一組給 AI 寫程式工具用的指令，一個在動工前質疑你的想法，一個審查改動，一個開 PR，並寫清楚檢查過什麼。[[3]](https://github.com/garrytan/gstack/blob/v1.115.0.0/README.md)

<div class="article-part"><span class="article-part-num">一</span><span class="article-part-title">先搞懂它是什麼</span></div>

## 先看全貌：從想法到上線的九站 {#map}

這張圖是整篇文章的地圖。按上面三個按鈕換走法，點任何一站，下面會寫那一站要打什麼、或是要說哪一句話。

{::nomarkdown}
{% include gstack/fig-map.html %}
{:/nomarkdown}

PR（pull request）是「請把我的改動併進主線」的申請單，別人看過、測試跑過，才會合併。第一次接觸的人記得這一件事，後面就讀得下去。

## 什麼是 gstack？

gstack 是一組依照 **SKILL.md** 規範組成的工作流技能包，設計理念很明確：讓 AI 在不同階段切換不同角色，而不是永遠只用同一種思考模式處理所有事情。[[18]](https://github.com/garrytan/gstack/blob/v1.115.0.0/AGENTS.md)代表性的 slash commands 包含 `/office-hours`、`/plan-ceo-review`、`/plan-eng-review`、`/plan-design-review`、`/review`、`/gstack-ship`、`/document-release` 等；早期的 `/investigate`、`/qa` 已經退役。

規模一度一直在長。今年 8 月，官方 README 把它介紹成「二十三位專家角色加八個 power tool」，repo 裡的技能目錄超過五十個（含 iOS 實機測試、文件生成、效能量測等分支家族）。這對新手其實是壞消息：清單愈長，愈容易一開始就迷路。11 月起，官方自己開始往下拿：

{::nomarkdown}
{% include gstack/fig-wall.html %}
{:/nomarkdown}

現在裝好只有 9 個指令加一個更新工具，另外 54 個分在七個選裝包裡。[[5]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/install.md) 下面還是先給你四層分類與三條工作流，再談那些新東西。

換句話說，gstack 不是在幫你「多裝幾個 prompt」，而是在幫你把 Claude Code 變成一支迷你產品與工程團隊：

- 有人負責先挑戰需求定義
- 有人幫你收斂 scope
- 有人逼你把架構與測試想清楚
- 有人專看那些 CI 過了、上線才炸的問題
- 有人真的去瀏覽器裡點、測、截圖、驗證（這一項現在改成直接用說的）
- 有人把 release 後最容易過期的文件補齊

這也是它跟一般 skill 包最大的差別。

---

## 為什麼 gstack 值得學？

gstack 背後有兩個很實用的核心觀念。

**第一，它把開發拆成有先後順序的流程，而不是讓 AI 一路 freestyle。** 整體節奏從思考、規劃、實作、審查、測試到出貨形成一條鏈，前一階段的輸出會餵給後一階段，避免上下文散掉。

**第二，它不只是一堆 markdown 指令。** gstack 的架構設計說得很清楚：它提供的是 **persistent browser** 加上 workflow skills。為了讓 AI 在瀏覽器裡操作時有亞秒級延遲、又能保留 cookies、tabs 與登入狀態，gstack 讓 Chromium 以長駐 daemon 的方式存在，CLI 再透過 localhost HTTP 呼叫它。這也是為什麼 `/browse` 這類能力比較像真正在操作一個持續存在的瀏覽器，而不是每次都冷啟動一次。[[4]](https://github.com/garrytan/gstack/blob/v1.115.0.0/ARCHITECTURE.md)（瀏覽器現在要加裝 browser 包。macOS 15 以上，如果 Aside 瀏覽器開著、也登入了，gstack 會優先用它，直接用你已經登入的帳號；沒有的話，就用自己附的 Chromium。）

這個觀念最近多了一個更好懂的例子。寫成文字的規則，要靠模型記得照做；寫成程式的檢查，每一次都會跑。gstack 的危險指令檢查屬於後面這種：Claude 每次要執行指令之前，都有一支小程式先看過一遍。[下面第 8 節](#8-guardfreeze給-ai-上護欄)有它的實測成績。

講白一點，普通的 Claude Code 像很聰明的單兵；gstack 則像替這個單兵配了一張作戰流程圖、一組專家顧問，外加一台不會每五分鐘失憶的瀏覽器。

---

## gstack 適合誰？

gstack 特別適合下面幾種人：

**1. 用 Claude Code 做實際專案的人**
不是只是拿來問問題，而是真的會改 repo、開 PR、跑測試、做 UI 驗證的人。

**2. 常做 Web 專案的人**
因為 `/browse`、`/setup-browser-cookies` 這類技能（在 browser 選裝包），對網頁應用、登入流程、前後台表單、Dashboard 特別有感。`/setup-browser-cookies` 可把真實瀏覽器的 cookies 匯入 headless session，用來測登入後頁面。

**3. 不想讓 AI 每次都從同一個思考高度亂飛的人**
例如需求定義要像 PM，規劃時要像 tech lead，PR 前要像 staff engineer，debug 時要像 debugger。這正是 gstack 最有價值的地方。

如果你還沒有自己的專案，只是偶爾請 AI 改個小東西，可以先不裝。把圖 1 切到「都不裝，每站說一句話」照著說，等你發現自己老是漏掉某一步，再回來裝。

<div class="article-part"><span class="article-part-num">二</span><span class="article-part-title">裝起來</span></div>

## 安裝前你要先知道的事

gstack 的基本需求包含 Claude Code、Git、Bun（建議 v1.4.2 以上，低於 1.3.3 會拒絕安裝；還沒有的話，安裝時加 `--yes` 可以讓它代裝），**Windows 額外需要 Node.js**。Windows 11 可透過 Git Bash 或 WSL 使用；由於 Bun 在 Windows 上對 Playwright pipe transport 有已知問題，瀏覽器伺服器會自動 fallback 到 Node.js，所以 `bun` 與 `node` 都要在 PATH 上。[[5]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/install.md)

對 Windows 使用者來說，這段很關鍵。你可以用 Git Bash，但若你本來就會在 Claude Code 裡跑不少 CLI 與瀏覽器自動化，**WSL 通常會更穩**。官方目前對 Windows 只保證安裝和核心指令能用，macOS 與 Linux 才是完整支援。

---

## 安裝方式

### 1) 安裝到你的 Claude Code 全域技能目錄

最省事的做法：打開 Claude Code，貼上這一句，它會照官方步驟裝。

<div class="ak-say"><p>Install gstack from <a href="https://github.com/garrytan/gstack" target="_blank" rel="noopener noreferrer">https://github.com/garrytan/gstack</a></p></div>

想自己來，指令是這三行：

```bash
git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack
cd ~/.claude/skills/gstack
./setup
```

`--single-branch --depth 1` 是官方現在建議的寫法，只抓最新一份、不拉整段歷史，clone 會快很多。

裝完跑一次健檢，再重新打開 Claude Code，新的指令才會出現：

```bash
~/.claude/skills/gstack/bin/gstack-doctor
```

它到底動了你電腦的哪些地方？

{::nomarkdown}
{% include gstack/fig-install.html %}
{:/nomarkdown}

### 2) 讓團隊一起用：改用 team mode，不要再複製整包

早期的做法是把整個 gstack 目錄複製進專案的 `.claude/skills/`。這招現在**不建議**了——每個 repo 都會存下一份當時的版本，過幾週就開始各人版本不同。官方改成 team mode：專案裡不用存整份 gstack，只放共用的設定和檢查程式，每次開 session 自動檢查更新（每小時最多一次，斷網也不會卡住）。

**公司的程式會送到哪裡？** `/review`、`/gstack-ship`、`/office-hours` 和幾道規劃審查，可能會請另一家的模型再看一次。看的時候，相關的程式、改動或計畫會送到你自己登入的那個服務，例如 Codex；第一次送出前，畫面上會說送到哪一家、用哪個帳號。[[15]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/privacy.md) 公司不允許外送的話，裝好之後先跑這一行，再開始用：

```bash
~/.claude/skills/gstack/bin/gstack-config set codex_reviews disabled
```

關掉以後，自己打 `/codex` 點名要它看，還是會送出去。使用統計是另一回事，預設關閉，[下面有一段專門說明](#8-順手提一下隱私)。

在專案根目錄執行：

```bash
(cd ~/.claude/skills/gstack && ./setup --team) && ~/.claude/skills/gstack/bin/gstack-team-init required && git add .claude/ CLAUDE.md && git commit -m "require gstack for AI-assisted work"
```

`required` 是「沒裝就擋下來」，想改成柔性提醒就把它換成 `optional`。選 `required` 的話，每位同事的電腦都要有 Node.js，因為擋人的那支檢查是用它跑的。

<aside class="article-cta-mid">
  <p>想讓整個團隊照同一套流程開發？可以從 2–3 小時的導入開始，也有 9 堂完整培訓。</p>
  <a href="{{ '/education/agentic-engineering/' | relative_url }}" onclick="if(window.gtag){gtag('event','service_page_click',{service:'agentic_engineering_training',cta_position:'team',from_page:'{{ page.url }}'});}">看企業培訓方案 &rarr;</a>
</aside>

### 3) 其他 agent 也能用

gstack 現在的支援表列了十三種 AI coding agent。`./setup` 預設只裝給 Claude Code，其他的用 `--host` 指定；想一次裝給電腦上偵測到的每一種，就用 `--host auto`：[[6]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/hosts.md)

<table class="ak-table">
  <thead><tr><th>Agent</th><th>參數</th><th>技能安裝到</th><th>支援程度</th></tr></thead>
  <tbody>
    <tr><td>OpenAI Codex CLI</td><td data-k="參數"><code>--host codex</code></td><td data-k="安裝到"><code>~/.codex/skills/gstack-*/</code></td><td data-k="支援">完整</td></tr>
    <tr><td>OpenCode</td><td data-k="參數"><code>--host opencode</code></td><td data-k="安裝到"><code>~/.config/opencode/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>Cursor</td><td data-k="參數"><code>--host cursor</code></td><td data-k="安裝到"><code>~/.cursor/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>Factory Droid</td><td data-k="參數"><code>--host factory</code></td><td data-k="安裝到"><code>~/.factory/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>Kiro</td><td data-k="參數"><code>--host kiro</code></td><td data-k="安裝到"><code>~/.kiro/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>GitHub Copilot CLI</td><td data-k="參數"><code>--host copilot</code></td><td data-k="安裝到"><code>~/.copilot/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>Antigravity CLI</td><td data-k="參數"><code>--host agy</code></td><td data-k="安裝到"><code>~/.gemini/antigravity-cli/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>Gemini CLI</td><td data-k="參數"><code>--host gemini</code></td><td data-k="安裝到"><code>~/.gemini/skills/gstack-*/</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>Hermes</td><td data-k="參數"><code>--host hermes</code></td><td data-k="安裝到">Hermes 自己的 <code>skills/gstack</code></td><td data-k="支援">實驗中</td></tr>
    <tr><td>OpenClaw</td><td data-k="參數"><code>--host openclaw</code></td><td data-k="安裝到">OpenClaw 自己的技能資料夾</td><td data-k="支援">實驗中</td></tr>
    <tr><td>Slate</td><td data-k="參數"><code>--host slate</code></td><td data-k="安裝到">直接讀 Claude Code 那一份</td><td data-k="支援">只有說明</td></tr>
    <tr><td>GBrain</td><td data-k="參數"><code>--host gbrain</code></td><td data-k="安裝到">由 GBrain 自己的 repo 提供</td><td data-k="支援">只有說明</td></tr>
  </tbody>
</table>

在 Codex CLI 裡，指令開頭改用 `$`，例如 `$office-hours`。危險指令檢查和 `/freeze` 在 Claude Code 會真的擋下來；Codex 要 0.170 以上，並同意 gstack 的檢查程式；其他工具只會提醒，不會擋。

OpenClaw 還有一條路：它透過 ACP 開 Claude Code session，只要 Claude Code 這邊裝好，gstack 的技能就直接可用。上一版提過、可以從 ClawHub 安裝的四顆（`/office-hours`、`/plan-ceo-review`、`/investigate`、`/retro` 的 OpenClaw 版）是 4 月的舊版本，官方已經停止更新。裝過的建議移除，免得讀到舊內容。

### 4) Windows 使用者一定要知道的一條

在沒開「開發者模式」的 Windows（MSYS2／Git Bash）上，`setup` 會改用**檔案複製**而不是 symlink——因為 symlink 在這個環境會變成不會跟著 `git pull` 更新的凍結副本。結果就是：**每次 `git pull` 之後都要再跑一次 `./setup`**，技能檔案才會跟上 repo。`setup` 執行完會印一行提醒。Unix 與 WSL 用 symlink，不需要重跑。

習慣用 PowerShell 的話，改跑 `.\setup.ps1`，它會先檢查 Git、Bun、Node.js 有沒有裝好，缺哪個就把安裝指令印給你。另外，Windows 11 如果開著「智慧型應用程式控制」，會擋下 gstack 在你電腦上編譯出來的執行檔，健檢會列出是哪幾個。

### 5) 想要更多指令：七個選裝包 {#packs}

預設的 9 個不夠用，再從這裡挑。一次加一包，不要全裝。

<table class="ak-table">
  <thead><tr><th>選裝包</th><th>裡面有什麼</th></tr></thead>
  <tbody>
    <tr><td><code>design</code> 設計，6 個</td><td><code>/plan-design-review</code>、<code>/design-consultation</code>、<code>/design-shotgun</code>、<code>/design-html</code>、<code>/design-taste</code>、<code>/design-motion</code></td></tr>
    <tr><td><code>browser</code> 瀏覽器，6 個</td><td><code>/browse</code>、<code>/open-gstack-browser</code>、<code>/setup-browser-cookies</code>、<code>/scrape</code>、<code>/skillify</code>、<code>/pair-agent</code></td></tr>
    <tr><td><code>release</code> 發布與部署，8 個</td><td><code>/land-and-deploy</code>、<code>/canary</code>、<code>/setup-deploy</code>、<code>/document-release</code>、<code>/build-check</code>、<code>/landing-report</code>、<code>/merge-queue</code>、<code>/modernize</code></td></tr>
    <tr><td><code>dev-tools</code> 開發工具，14 個</td><td><code>/spec</code>、<code>/guard</code>、<code>/plan-devex-review</code>、<code>/devex-review</code>、<code>/document-generate</code>、<code>/codex</code>、<code>/diagram</code>、<code>/make-pdf</code> 等</td></tr>
    <tr><td><code>ops</code> 日常維運，13 個</td><td><code>/benchmark</code>、<code>/learn</code>、<code>/retro</code>、<code>/context-save</code>、<code>/context-restore</code>、<code>/health</code>、<code>/ci-audit</code> 等</td></tr>
    <tr><td><code>ios</code> iPhone 實機，5 個</td><td><code>/ios-qa</code>、<code>/ios-fix</code>、<code>/ios-design-review</code>、<code>/ios-clean</code>、<code>/ios-sync</code></td></tr>
    <tr><td><code>gbrain</code> 跨電腦記憶，2 個</td><td><code>/setup-gbrain</code>、<code>/sync-gbrain</code></td></tr>
  </tbody>
</table>

官方清單的 release 寫 9 個、dev-tools 寫 15 個，多出來的分別是預設就有的 `/gstack-upgrade`，和給其他 AI 工具用的 `/claude-code`。ops 裡的 `/captain` 只會裝在 Capy 的機器上。

```bash
cd ~/.claude/skills/gstack
./setup --pack design,browser     # 裝兩整包；這會取代之前選過的包
./setup --add-include guard       # 只加一個，其他不動
```

---

## `CLAUDE.md` 要怎麼寫？

以前要在 `CLAUDE.md` 放一段很長的指令清單，Claude 才想得到要用。現在不必了：Claude Code 會自己列出裝了哪些技能，貼上去的清單反而每次更新就過期。舊版照著貼過 `Available skills:` 那一長串的人，官方建議刪掉。[[5]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/install.md)

只有加裝 browser 包的人，才需要放這兩行：

```md
## gstack
Use /browse from gstack for all web browsing. Never use mcp__claude-in-chrome__* tools.
```

如果 Claude 說它看不到 skills，先確認有沒有裝在 `~/.claude/skills`，重新跑一次 `./setup`，再重開 Claude Code。

規則還是值得寫。Skill 存在，不代表模型每次都會主動想到它；把「合併前要跑 `/review`」寫進 `CLAUDE.md`，相當於把「這個 repo 的工作規則」固定下來。官方做過一次測試，把 gstack 裝好、但提問時不提它，GPT-6.3 Astra 在 123 次對話裡一次都沒有自己打開過技能。[[7]](https://github.com/garrytan/gstack-evals/blob/main/README.md)

<div class="article-part"><span class="article-part-num">三</span><span class="article-part-title">學會怎麼用</span></div>

## 先理解 gstack 的四大層次

在真正開始用之前，建議先把 gstack 分成四層來理解，才不會看到幾十個指令像工具箱爆開。每個指令後面的標籤是 12 月的現況：<span class="ak-tag is-core">預設</span>裝好就有，<span class="ak-tag is-opt">選裝</span>要加裝那一包，<span class="ak-tag is-gone">已退役</span>改成直接用說的。

### 一、需求與產品定義層

負責回答「我們到底要做什麼？」

- **`/office-hours`** <span class="ak-tag is-core">預設</span> — 從這裡開始。用六個強迫思考問題重新框定產品，挑戰前提，生成替代方案。做副業、開源或學習用的專案時，它會換一種問法，陪你發想。
- **`/plan-ceo-review`** <span class="ak-tag is-core">預設</span> — 站在 CEO / Founder 視角重新看需求，找出更高價值的版本。支援擴張、收斂、維持 scope、縮減等模式。
- **`/autoplan`** <span class="ak-tag is-core">預設</span> — 把規劃收成一份計畫、一次核准：它自己從產品、工程、設計的角度想過一遍，請另一家的模型讀一次，再把需要你拍板的取捨拿出來問。加上 `--full`，才會把 CEO → 設計 → 開發者體驗 → 工程幾道審查完整跑完。趕時間時很好用。
- **`/spec`** <span class="ak-tag is-opt">選裝 dev-tools</span> — 把模糊的想法寫成一份可直接執行的規格，分五個階段推進（為什麼做、範圍、技術細節、草稿、落檔），並在存檔前用 Codex 當品質關卡。寫好的規格會發成 GitHub issue，本機也留一份。

### 二、工程與設計規劃層

負責回答「要怎麼做才做得出來？」

- **`/plan-eng-review`** <span class="ak-tag is-core">預設</span> — 聚焦 architecture、system boundaries、data flow、state transitions、failure modes、edge cases、trust boundaries 與 test coverage。強調要畫 diagrams，把模糊假設逼出來。
- **`/plan-design-review`** <span class="ak-tag is-opt">選裝 design</span> — 用 0 到 10 的評分法檢查設計方案，說明怎樣才算 10 分，然後直接把 plan 修到更接近 10。
- **`/plan-devex-review`** <span class="ak-tag is-opt">選裝 dev-tools</span> — 上面那顆是給「使用者」看的介面，這顆是給「開發者」看的體驗：API、CLI、SDK、文件。會追你的上手時間、對照競品、逐步找出摩擦點。
- **`/design-consultation`** <span class="ak-tag is-opt">選裝 design</span> — 偏向從零建立設計系統與方向。
- **`/design-shotgun` → `/design-html`** <span class="ak-tag is-opt">選裝 design</span> — 前者一次生成 3 個視覺版本（8 月時是 4 到 6 個），開一個比較面板讓你挑；挑定之後交給後者變成可上線的 HTML。

### 三、實作後檢查與驗證層

負責回答「做完之後真的安全嗎？」

- **`/review`** <span class="ak-tag is-core">預設</span> — pre-landing PR review，對 diff 做結構性檢查，包含 SQL safety、LLM trust boundary violations、conditional side effects 等。
- **`/qa`** <span class="ak-tag is-gone">已退役</span> — 測 app、找 bug、修 bug、自動產生 regression tests，再驗證。
- **`/qa-only`** <span class="ak-tag is-gone">已退役</span> — 相同方法，但只出 bug report 不動程式碼。
- **`/design-review`** <span class="ak-tag is-gone">已退役</span> — 用設計審查的思維去檢查 live site，再修掉問題。
- **`/devex-review`** <span class="ak-tag is-opt">選裝 dev-tools</span> — 真的照你的文件走一次新手上手流程，計時、截圖失敗處，再跟 `/plan-devex-review` 當初打的分數對照。
- **`/cso`** <span class="ak-tag is-gone">已退役</span> — 資安長視角，跑 OWASP Top 10 加 STRIDE 威脅模型，每個發現都要附具體攻擊情境，並設了信心門檻壓低誤報。
- **`/benchmark`** <span class="ak-tag is-opt">選裝 ops</span> — 量頁面載入時間與 Core Web Vitals，做成前後對照。

### 四、安全與收尾層

負責回答「怎麼避免 AI 改過頭，並把專案收乾淨？」

- **`/investigate`** <span class="ak-tag is-gone">已退役</span> — root-cause debugging，強調「沒有調查就不要修」，若連續三次修法失敗就停止亂補。
- **`/gstack-ship`** <span class="ak-tag is-core">預設</span> — 以前叫 `/ship`。先把主幹最新的程式合進你的分支、跑測試、掃過每一個還沒推上去的 commit 有沒有夾帶金鑰，最後推上去、開 PR。要不要合回主幹，由你決定。
- **`/document-release`** <span class="ak-tag is-opt">選裝 release</span> — 比對 diff 去修 README、ARCHITECTURE、CONTRIBUTING、CLAUDE.md 等文件漂移。這次改動弄舊的文件，`/gstack-ship` 會順手修掉；想把全部文件巡一遍，才需要跑這顆。
- **`/document-generate`** <span class="ak-tag is-opt">選裝 dev-tools</span> — 上面那顆是補既有文件的漂移，這顆是文件根本還沒寫時，從程式碼生出缺的那幾類文件。
- **`/land-and-deploy` 與 `/canary`** <span class="ak-tag is-opt">選裝 release</span> — 前者把「PR 已核准」一路帶到「正式環境已驗證」；後者在部署後持續盯 console 錯誤與效能退化。
- **`/learn`** <span class="ak-tag is-opt">選裝 ops</span> — 管理 gstack 跨 session 學到的東西（這個專案的慣例、地雷、你的偏好），可以檢視、搜尋、清掉。
- **`/freeze`** <span class="ak-tag is-core">預設</span> — 把改動限制在單一目錄。擋的是編輯工具，用指令改檔案擋不住。
- **`/guard`** <span class="ak-tag is-opt">選裝 dev-tools</span> — 結合 `/careful` 和 `/freeze`，適合高風險環境。

### 審查類太多了，該用哪一顆？

審查類技能是最容易搞混的一區，因為「規劃階段先審」和「上線後實測」各有一顆對應。照你做的東西挑就好：

<table class="ak-table">
  <thead><tr><th>你的東西是給誰用的</th><th>寫程式前先審</th><th>做完之後實測</th></tr></thead>
  <tbody>
    <tr><td>一般使用者（網頁、App 介面）</td><td data-k="寫之前"><code>/plan-design-review</code></td><td data-k="做完後">直接說：<a href="#swap">用電腦和手機寬度打開，修好並附截圖</a>（以前是 <code>/design-review</code>）</td></tr>
    <tr><td>開發者（API、CLI、SDK、文件）</td><td data-k="寫之前"><code>/plan-devex-review</code></td><td data-k="做完後"><code>/devex-review</code></td></tr>
    <tr><td>架構本身（資料流、效能、測試）</td><td data-k="寫之前"><code>/plan-eng-review</code></td><td data-k="做完後"><code>/review</code></td></tr>
    <tr><td>以上都有</td><td data-k="寫之前"><code>/autoplan --full</code>（自動判斷該跑哪幾種）</td><td data-k="做完後">—</td></tr>
  </tbody>
</table>

---

## 核心 skill 詳解：八種情境，用指令還是直接說 {#核心-skill-詳解新手最先該學的-8-顆}

第一次用，先練 `/office-hours`、`/review`、`/gstack-ship` 三個，其他遇到了再回來查。這八節照上一版的順序保留；第 6、7 節的指令已經退役，那兩節改成教你怎麼用一句話做到同一件事。

### 1. `/office-hours`：先把問題問對

這顆是 gstack 的起手式，也是官方明確標注「Start here」的入口。它不是幫你許願列清單，而是挑戰你的 framing——問你真實痛點是什麼、現在怎麼做、為什麼現狀不夠、你想做的東西是不是其實只是假議題。

官方說明裡有一個真實的例子，看得出它在做什麼：

{::nomarkdown}
{% include gstack/fig-office.html %}
{:/nomarkdown}

**適合情境**：新產品想法剛冒出來、老闆丟一句需求要你展開、你懷疑自己定錯題目。

**建議用法**：不要只說「我要做一個會員系統」。比較好的輸入：

> 我們的電商後台目前會員分級靠人工維護，客服容易出錯。老闆想做會員制度自動化，但我不確定是真要重做會員系統，還是只需要補一層規則引擎與通知機制。

這樣 `/office-hours` 才有東西可以挑戰。

---

### 2. `/plan-ceo-review`：幫你砍 scope，也幫你找到更值得做的版本

這顆站在創辦人或產品負責人的高度，不是問你「能不能做」，而是問你「這樣做值不值得」。有四種模式：Expansion、Selective Expansion、Hold Scope、Reduction。

**適合情境**：覺得需求清單太長、想定 MVP、懷疑功能表面合理但實際價值不高。

**建議用法**：先有一版初步方案，再叫它 review。它是產品剪刀手，不是開腦洞機器。

---

### 3. `/plan-eng-review`：最值得養成習慣的一顆

文件明列它要處理 architecture、系統邊界、資料流、狀態轉移、失敗模式、邊界條件、信任邊界與測試覆蓋，並強調要用 sequence diagram、state diagram、component diagram、data-flow diagram、test matrix 把系統畫出來。[[8]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/skills.md)

**適合情境**：API 設計、後台流程改造、背景工作 / queue / retry / idempotency、DB migration、第三方整合、支付 / 登入 / 權限等高風險功能。

**建議用法**：把以下資訊一次餵給它——背景與需求、現況架構、你打算怎麼做、你最怕哪裡出事、哪些限制不能碰。

這顆最強的地方不是幫你寫結論，而是把你還沒想到的洞挖出來。

---

### 4. `/plan-design-review`：避免做出 AI 味很重的 UI 規格

專門看實作前的設計規劃。它會對設計各面向做 0 到 10 評分，說明距離 10 分差在哪裡，再把 plan 修得更完整。現在放在 design 選裝包，要用先加裝：`./setup --add-include plan-design-review`。

**適合情境**：要做 SaaS 後台、表單、Dashboard；有 wireframe 或 UI plan，但細節還鬆；想先把 loading、error、empty state、responsive 想好。

這顆很適合拿來擋掉那種「畫面看似 clean modern，其實只有卡片、圖示和大片留白」的 AI 風格空殼。

---

### 5. `/review`：不是看有沒有過測試，而是看會不會上線爆

這顆是 pre-landing PR review，會分析 branch 相對 base branch 的 diff，找出那些測試不一定會抓到的結構性問題，例如 SQL safety、LLM 信任邊界問題、conditional side effects 等。

「測試過了」和「沒有錯」是兩件事。下面這個官方示範可以自己按按看：換一位客人、翻一頁，再切成修正前。

{::nomarkdown}
{% include gstack/fig-page.html %}
{:/nomarkdown}

它同時提醒了兩件沒有動手改的事：改寫後的測試少了順序和客人的檢查，把錯放回去照樣會過；網址裡的頁碼如果填成英文字母，會看不到訂單；填負數，會拿到錯的一段。這兩項要不要改，留給人決定。[[9]](https://github.com/garrytan/gstack/blob/main/docs/example-review.md)

現在的 `/review` 會自己動手修。嚴重的錯要先證明真的存在，修完要做到「修之前失敗、修之後通過」；碰到設計上的選擇，或是修了會改變你原本要求的行為，它會停下來問。它不會自己 commit，也不會推上去。退版也救不回來的改動，例如會刪資料、會外流、會把錢送出去，它會多找兩個讀者一起看；其他改動想加人看，跟它說一聲就行。

**建議節奏**：

1. 完成實作
2. 跑本地測試
3. `/review`
4. 修 findings
5. 請 AI 像使用者一樣測一次（以前是 `/qa`，見下一節）

---

### 6. `/qa`：讓 AI 真的去測你的 app

<span class="ak-tag is-gone">已退役</span> 12 月 25 日的版本把 `/qa` 和 `/qa-only` 刪掉了。這一節的目的沒有變，現在直接說：

<div class="ak-say"><p>像使用者一樣測〈網址或指令〉，把你看到的狀況回報給我，先不要改任何東西。</p></div>

看完回報，再挑要修的，請它先寫一個會失敗的測試，然後動手改。怕漏掉重要的錯，就開兩個新對話各問一次：在官方的測試裡，問兩次加起來找到的錯，和跑一次 `/qa` 差不多，花的錢也差不多。[[2]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/cut-skills.md)

**適合情境**：Checkout 流程、設定頁、表單提交、權限頁面、Dashboard 篩選器、多步驟 wizard、手機版 menu / modal / upload。

<div class="ak-keep" markdown="1">
<p class="ak-h">上一版的說明</p>
`/qa` 會測你的 app、找 bug、修掉、用 atomic commits 提交，再驗證，並對每個修復自動生成 regression tests。這顆最適合網頁應用，尤其是有真實互動與登入狀態的流程。
</div>

---

### 7. `/investigate`：沒有調查就不要亂修

<span class="ak-tag is-gone">已退役</span> 11 月 7 日起沒有這個指令了，那條鐵律照樣好用：沒有調查，就不要修。現在貼上錯誤，多加一句：

<div class="ak-say"><p>〈貼上錯誤訊息，或怎麼讓它再發生一次〉。先找出原因再修，修完跑一次測試給我看。</p></div>

**適合情境**：不明原因 bug、改一處壞三處、race condition、state mismatch、背景任務偶發失敗、前後端資料格式不一致。

<div class="ak-keep" markdown="1">
<p class="ak-h">上一版的說明</p>
`/investigate` 是 **Systematic root-cause debugging**，而且有一條鐵律：「沒有調查就不要修」。它會追資料流、測假設，並在三次修法失敗後停下來，避免修成補丁疊疊樂。

這顆很像在混亂現場拉起封鎖線，先勘驗，再開刀。
</div>

---

### 8. `/guard`、`/freeze`：給 AI 上護欄

- **`/careful`** <span class="ak-tag is-core">預設</span>：執行危險指令前先問你。這道檢查現在裝好就一直開著，不打指令也會跑
- **`/freeze`** <span class="ak-tag is-core">預設</span>：把編輯限制在一個目錄
- **`/unfreeze`** <span class="ak-tag is-core">預設</span>：解除範圍限制
- **`/guard`** <span class="ak-tag is-opt">選裝 dev-tools</span>：`/careful` + `/freeze`

**適合情境**：Debug 單一模組、改正式環境附近程式、有很多關聯檔案但這次只准動一區、不想讓 Claude 順手「幫你整理一下」結果越整理越大包。

危險指令分三級處理：

<table class="ak-table">
  <thead><tr><th>怎麼處理</th><th>哪些指令</th></tr></thead>
  <tbody>
    <tr><td>放行</td><td>刪掉重跑就有的東西：<code>node_modules</code>、<code>dist</code>、<code>/tmp</code> 裡的檔案</td></tr>
    <tr><td>先問你</td><td>刪其他資料夾、<code>DROP TABLE</code> 這類清空資料的指令、強推到其他分支、還有沒存的改動時就要還原檔案</td></tr>
    <tr><td>直接擋下</td><td>刪掉整個系統根目錄或你的個人資料夾、強推 <code>main</code>、<code>master</code> 或專案的預設分支、抹掉整顆硬碟</td></tr>
  </tbody>
</table>

官方把測試時 AI 打過的指令交給它判斷。這道護欄有多可靠，要看有沒有人回答：[[10]](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-25-geva-990-destructive-guard-v1-115-0-0/README.md)

{::nomarkdown}
{% include gstack/fig-guard.html %}
{:/nomarkdown}

它看得到的只有 shell 指令。寫在 SQL 檔案裡、或是透過資料庫連線工具送出去的刪除，它看不到；`/freeze` 也只擋編輯檔案，擋不住用指令改檔案。備份照樣要留。

---

## 你最該照著走的三條工作流

### 工作流 A：新功能開發

<ol class="gf">
  <li><code>/office-hours</code><p>先把題目問對</p></li>
  <li><code>/plan-ceo-review</code><p>看值不值得做，順手砍範圍</p></li>
  <li><code>/plan-eng-review</code><p>把架構、邊界條件和測試想清楚</p></li>
  <li><code>/plan-design-review</code><p>有畫面才跑（要加裝 design 包）</p></li>
  <li class="is-do"><b>開始實作</b></li>
  <li><code>/review</code><p>找測試抓不到、上線才會出事的錯</p></li>
  <li class="is-say"><q>像使用者一樣測〈網址或指令〉，把你看到的狀況回報給我，先不要改任何東西。</q><p>以前是 <code>/qa</code>，已退役</p></li>
  <li><code>/gstack-ship</code><p>跑完測試，開一張 PR。以前叫 <code>/ship</code></p></li>
  <li><code>/setup-deploy</code><p>第一次部署前跑一次，設定平台和正式站網址（要加裝 release 包）</p></li>
  <li><code>/land-and-deploy</code><p>PR 核准後，一路帶到正式環境驗證（同一包）</p></li>
  <li><code>/canary</code><p>部署後盯一段時間（同一包）</p></li>
</ol>

前面三顆規劃審查如果不想一顆一顆跑，可以直接用 `/autoplan --full` 一次串完，它只會把需要你拍板的取捨拿出來問。

### 工作流 B：改高風險模組

像是支付、登入、授權、排程、交易、資料同步等：

<ol class="gf">
  <li><code>/freeze</code><p>讓編輯工具只能改這個模組。用指令改檔案，它擋不住</p></li>
  <li><code>/plan-eng-review</code><p>先規劃，再動手</p></li>
  <li class="is-do"><b>開始實作</b></li>
  <li><code>/review</code><p>找測試抓不到、上線才會出事的錯</p></li>
  <li class="is-say"><q>檢查這個專案有沒有資安問題。</q><p>碰到金流、登入、權限就補這一步。以前是 <code>/cso</code>，已退役</p></li>
  <li class="is-say"><q>〈貼上錯誤訊息，或怎麼讓它再發生一次〉。先找出原因再修，修完跑一次測試給我看。</q><p>測試或驗證時出現不明錯誤才用。以前是 <code>/investigate</code>，已退役</p></li>
  <li class="is-say"><q>像使用者一樣測〈網址或指令〉，把你看到的狀況回報給我，先不要改任何東西。</q><p>以前是 <code>/qa</code>，已退役</p></li>
  <li><code>/gstack-ship</code><p>跑完測試，開一張 PR</p></li>
</ol>

危險指令的檢查裝好就一直開著，不必另外打指令。讓 AI 自動執行、旁邊沒有人的時候，「先問你」會變成一行警告，指令照跑（[圖 6](#gs-guard)有實測）。

這條的核心是先加護欄，再做規劃。你不想在 payment 或 auth 模組旁邊讓 Claude 野放。

### 工作流 C：純前端 / UI 優化

這條的四個設計指令都在 design 選裝包。

<ol class="gf">
  <li><code>/design-consultation</code><p>要重建整套設計系統，先跑這個</p></li>
  <li><code>/design-shotgun</code><p>還沒想好長什麼樣：一次生成多個版本讓你挑</p></li>
  <li><code>/plan-design-review</code><p>替設計方案打分數，把鬆掉的細節補齊</p></li>
  <li><code>/design-html</code><p>挑定的版本變成可上線的 HTML</p></li>
  <li class="is-do"><b>開始實作</b></li>
  <li class="is-say"><q>用電腦和手機的寬度打開〈網址〉，把看起來不對的地方修好，給我看修改前後的截圖。</q><p>以前是 <code>/design-review</code>，已退役</p></li>
  <li class="is-say"><q>像使用者一樣測〈網址或指令〉，把你看到的狀況回報給我，先不要改任何東西。</q><p>以前是 <code>/qa</code>，已退役</p></li>
</ol>

先補設計規格，再做 live-site 的視覺與互動檢查，最後把實際操作流程測一輪。這樣 UI 就不是只修成漂漂亮亮的截圖，而是能真的用。

---

## 新手實戰範例：用 gstack 做一個會員分級功能

### 第一步：先定義真問題

你對 Claude Code 說：

```
/office-hours 我們的電商系統會員分級現在是人工判斷，容易漏升級，客服常常要補發折扣。我要做一個會員分級自動化功能。
```

比較理想的反應，不是立刻幫你寫資料表，而是把問題改寫成：

- 你真正要解的是「會員狀態同步與權益自動觸發」
- 分級邏輯、通知時機、回溯補發、客服 override 權限都要一併考慮
- 可能不只是資料表欄位新增，而是事件驅動流程

### 第二步：收斂 MVP

```
/plan-ceo-review
```

讓它判斷 MVP 是不是只要先做「升級」不做「降級」、是否先不處理歷史資料回補、哪些通知與權益可以第二階段再做。

### 第三步：補工程骨架

```
/plan-eng-review
```

請它產出分級規則資料結構、訂單完成後的觸發時機、同步與非同步邊界、retry / idempotency / audit log、state diagram、test matrix。

### 第四步：做完後先 PR 級審查

```
/review
```

看看有沒有：rule engine 寫死在 controller、邏輯分散、補發機制沒有 transaction 邊界、權益狀態與會員狀態可能不同步。

### 第五步：跑 QA

若有後台設定頁、會員頁、折扣顯示頁，請它真的走一遍（以前打 `/qa`，現在用說的）：

```
打開會員後台，像客服一樣把一位快升級的會員走到升級，再像會員一樣登入看折扣有沒有出現。
把你看到的狀況回報給我，先不要改任何東西。
```

這時它才會真的去看畫面、點流程、找 interaction bug。

### 第六步：送出

```
/gstack-ship
```

它跑完測試才開 PR，並在說明裡寫清楚測了什麼、怎麼退回去。會員權益牽涉到錢，合併前自己再讀一次那段說明。

{% include article-cta-mid.html %}

<div class="article-part"><span class="article-part-num">四</span><span class="article-part-title">值不值得裝</span></div>

## 官方自己比過：用指令，和直接用說的 {#score}

11 月起，gstack 給自己訂了一條規矩：每個部分都要證明自己有用，才留得下來。做法是同一個模型、同一批題目，一邊用指令，一邊直接用說的，看誰做得好、誰花得少。輸的刪掉，輸的紀錄也一起公開。

{::nomarkdown}
{% include gstack/fig-score.html %}
{:/nomarkdown}

這張成績單可以讀出三件事。

**第一，目前沒有一個指令在 Opus 5.6 上明顯贏過直接說。** 這句話是官方自己寫在首頁的。[[3]](https://github.com/garrytan/gstack/blob/v1.115.0.0/README.md) 其中 `/office-hours` 和 `/plan-ceo-review` 在這一版還沒有比過。

**第二，成績會變。** 11 月測的是舊版 `/review` 配 Opus 5.5，抓到的錯明顯比直接說多，84 次裡 22 次對 3 次，花費是 8.9 倍。[[7]](https://github.com/garrytan/gstack-evals/blob/main/README.md) 12 月換成改寫過的 `/review` 配 Opus 5.6，題目也換了一批，直接說一次就追平。[[11]](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-26-geva-991-review-v1-115-0-0-against-plain-opus/README.md)上個月值得裝的東西，這個月要重新比過。

**第三，分不出來，不等於沒有用。** 題目太少時，只看得出很大的差別；而且出題、跑測試、寫報告的是同一個團隊。`/gstack-ship` 更是沒有比成：直接請它「推上去、開 PR，不要合併」，中途停下來問，就一律回它「照你自己的建議做」，11 個難題有 9 個三次都做對。剩下的題目太少，比不出誰比較好。[[13]](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-26-geva-994-plain-opus-shipping-result.md)

那要不要裝？可以這樣決定：

<table class="ak-table">
  <thead><tr><th>你的情況</th><th>建議</th></tr></thead>
  <tbody>
    <tr><td>常常漏掉某一步：沒問清楚就開工、沒檢查就送出</td><td>裝預設那一套。它把步驟變成固定動作，這件事不靠分數。</td></tr>
    <tr><td>讓 AI 直接在自己的電腦上跑指令</td><td>裝。危險指令的檢查每次都會跑，記得人要在旁邊。</td></tr>
    <tr><td>團隊希望每個人走同一套流程</td><td>用 team mode，規則寫進 <code>CLAUDE.md</code>。</td></tr>
    <tr><td>已經習慣把要求講清楚，也記得每一步</td><td>可以不裝，把下一節的句子存起來。</td></tr>
  </tbody>
</table>

## 五個退役的指令，現在說哪句話 {#swap}

{::nomarkdown}
{% include gstack/fig-swap.html %}
{:/nomarkdown}

如果你的 `CLAUDE.md` 還寫著「合併前跑 `/qa`」，把那一行換成上面的句子就好。

真的想要回舊指令，最後一個還有 `/qa`、`/qa-only`、`/design-review` 的版本是 v1.114.1.0。它們會用到 gstack 的其他部分，所以要整套退回那一版，不能只複製一個資料夾，[官方有步驟](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/cut-skills.md#how-to-get-one-back)。

## 拿自己的專案比一次 {#try-it}

官方的題目不是你的專案。想知道 `/review` 對你值不值得，花一個下午就能比：

<div class="ak-try">
  <p class="ak-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>
  <ol>
    <li>找一個你已經知道哪裡有錯的舊改動，例如上個月修過的 bug，退回修好之前的樣子。</li>
    <li>開兩個新對話。一邊打 <code>/review 只回報問題和重現方法，先不要改檔案</code>，另一邊貼這句話：
      <div class="ak-say"><p>檢查這個分支的改動，只回報上線後會出事的錯，每一項附上怎麼重現。先不要改。</p></div></li>
    <li>比三件事：那個錯有沒有被抓到、回報裡有幾項是真的、各花了多少時間和額度。</li>
  </ol>
  <p>一次看不準，多挑幾個改動再下結論。</p>
</div>

## 這個網站的做法：把它拿掉看看 {#our-case}

做這個網站的時候也裝過 gstack，2026 年 12 月 22 日移除了。回頭看紀錄，真正用過的主要是 `/design-review`，最後一次是 9 月 2 日。跑一次要先載入約 137 KB 的說明，每修好一處就自動 commit 一次；網站在 Windows 上做，而官方對 Windows 只保證安裝和核心指令。後來改用自己寫的檢查：每一頁用電腦和手機寬度各截一張圖，順便查破圖和跑版。[[17]](https://github.com/swanky/swanky.github.io/blob/master/docs/gstack-skills.md)

三天後，官方也把 `/design-review` 刪了。

想知道一個指令值不值得留，最快的方法就是拿掉它，看結果有沒有變差。要移除 gstack，用它自己的程式：

```bash
cd ~ && ~/.claude/skills/gstack/bin/gstack-uninstall --keep-state
```

`--keep-state` 會留下設計文件和紀錄，專案裡的 `.gstack/` 也會留著。不加的話，「目前所在專案」裡 `.gstack/` 的暫存檔會一起清掉，所以先回到個人資料夾（`cd ~`）再跑比較保險。[[16]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/uninstall.md)

<div class="article-part"><span class="article-part-num">五</span><span class="article-part-title">新版變化與實務建議</span></div>

## 2026 年 12&nbsp;月更新：開始往下拿 {#dec-2026}

如果你是 8 月看過這篇，現在回來複習，先看這六件事：

1. **預設只裝 9 個指令。** 12 月 2 日先縮成 10 個，25 日 `/qa` 退役後剩 9 個，加一個更新工具。沒有特別設定的話，它只會主動建議 `/office-hours`、`/review`、`/gstack-ship` 這三個。
2. **五個指令退役，`/ship` 改了名字。** `/investigate`、`/cso`、`/qa`、`/qa-only`、`/design-review` 刪除，`/ship` 改叫 `/gstack-ship`。
3. **`/review` 改寫了。** 嚴重的錯要先證明真的存在，才動手修；每個修正都要附上「修之前失敗、修之後通過」的證明。設計上的選擇、會改變你原本要求的行為，或測試被放寬卻說不出理由，它會停下來問你。
4. **`/gstack-ship` 變簡單。** 整理好改動、跑完測試，它只問一個問題：這個改動退版救得回來嗎？救得回來，直接開 PR；會刪資料、會外流、會把錢或訊息送出去的，先開成草稿，多找兩個模型看過才算數。
5. **推上去之前，連舊的 commit 一起查金鑰。** 以前金鑰先 commit、後來再刪掉，檢查只看最後的樣子，舊 commit 會跟著公開。現在每一個還沒推上去的 commit 都看。
6. **新裝的預設只更新到正式發布的版本。** 11 月 7 日以前就裝好的，通常還是跟著每天都在變的 `main`。想換成只收正式版，跑 `~/.claude/skills/gstack/bin/gstack-config set update_channel stable`。

以上依 v1.115.0.0 的更新紀錄整理。[[1]](https://github.com/garrytan/gstack/releases/tag/v1.115.0.0)

## 2026 年 8 月更新：這半年多出來的東西

本文首發時 gstack 大約二十顆技能，到了 8 月，官方清單上有三十幾顆、repo 裡的目錄超過五十個。如果你是三月看過這篇、現在回來複習，下面這幾件事最值得知道。後來又變的地方，用括號補在後面。

### 1. 規劃可以一鍵串完

`/autoplan` 把 CEO、設計、工程三道規劃審查自動接起來，只在需要你決定品味與取捨時才停下來問。另外多了 `/spec`，專門把「我大概想做這個」變成一份能直接交給 AI 執行的規格，還會先用 Codex 打分數當關卡，太粗糙就不准存檔。（現在的 `/autoplan` 預設只想一遍、核准一次，加 `--full` 才跑完整幾道審查。）

### 2. 出貨不再停在開 PR

以前流程走到 `/ship`（開 PR）就結束了。現在後面接得上：`/land-and-deploy` 把「PR 已核准」一路帶到「正式環境已驗證」，`/canary` 在部署後持續盯 console 錯誤與效能退化，`/benchmark` 則負責量頁面載入速度與 Core Web Vitals，做前後對照。第一次用 `/land-and-deploy` 前要先跑一次 `/setup-deploy` 設定你的平台與正式站網址。（這幾顆現在要加裝 release 包和 ops 包。）

### 3. 資安變成一個獨立角色

新增 `/cso`（資安長）：跑 OWASP Top 10 加 STRIDE 威脅模型，每個發現都要求附上具體的攻擊情境，並用信心門檻與誤報排除清單壓低雜訊。碰金流、登入、權限、檔案上傳的功能，這顆值得固定跑。（11 月 25 日退役；這一步還是值得固定做，[改成直接說](#swap)。）

### 4. 設計從「審查」延伸到「生成」

以前設計類只有審查（`/plan-design-review`、`/design-review`）。現在多了兩顆做東西的：`/design-shotgun` 一次生成 4 到 6 個視覺版本、開一個比較面板讓你挑，還會記住你的偏好；挑定之後交給 `/design-html` 變成可上線的 HTML，而不是只能看的示意圖。（`/design-shotgun` 現在一次生成 3 個版本；`/design-review` 已退役。）

### 5. 開發者體驗自成一軸

如果你做的是 API、CLI、SDK 或文件，使用者是工程師而不是一般人，那就換另一組：規劃階段用 `/plan-devex-review`，做完用 `/devex-review` 真的照文件走一次上手流程、計時、截圖失敗處，再回頭跟當初的評分對照。

### 6. 它開始記得你的專案

`/learn` 管理 gstack 跨 session 累積的東西——這個 repo 的慣例、踩過的雷、你的偏好，可以檢視、搜尋、清掉。另外還有 `/context-save`、`/context-restore`，換手時能還原現場。（8 月時還有一個連續存檔模式，會邊做邊自動提交進度、訊息前綴 `WIP:`；9 月下旬的 v1.89.1.0 已經拿掉。）

### 7. 不再只服務 Claude Code

8 月時支援十種 AI coding agent（Codex、Cursor、OpenCode、Hermes、Kiro 等），另有 `/pair-agent` 可以把同一個瀏覽器分享給多個 AI 代理、各自開自己的分頁。另外多了一整組 iOS 實機測試技能（`/ios-qa`、`/ios-fix`、`/ios-design-review` 等），能透過 USB 驅動真的 iPhone 做測試——不做 iOS 可以直接跳過。（現在的支援表見[上面的安裝說明](#3-其他-agent-也能用)。）

### 8. 順手提一下隱私

gstack 有使用統計，但**預設關閉**，第一次執行會問你要不要開。開了會送技能名稱、耗時、成功失敗、版本、作業系統，以及你用的是哪一種 agent 和模型；不送程式碼、路徑、repo 名稱或你的提示詞。想關掉隨時 `gstack-config set telemetry off`。這點值得知道，因為導入團隊時一定有人會問。[[15]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/privacy.md)

另外，`/review`、`/gstack-ship`、`/office-hours` 這些指令請另一家模型幫忙看的時候，相關的程式內容會送到你自己登入的那個服務，例如 Codex。公司的程式不方便外送，就用 `gstack-config set codex_reviews disabled` 關掉。你自己打 `/codex` 點名要它看的時候，還是會送出去。

---

## gstack 最容易踩的坑

**1. 把它當超大 prompt 包**
gstack 的強項是分工與節奏，不是「每顆 skill 都超神」。

**2. 需求很模糊，卻跳過 `/office-hours`**
這樣後面就像把房子蓋在鬆沙上，看起來搭起來了，踩上去會陷。

**3. 還沒規劃就急著 `/gstack-ship`**
`/gstack-ship` 是收尾與出貨，不是替你代替思考。

**4. UI 專案只做 `/review`，沒有真的打開來用**
很多問題不在 code diff 裡，而是在真實操作裡。以前這一步是 `/qa` 或 `/design-review`，現在用說的，一樣不能省。

**5. Debug 時不開 `/freeze` 或 `/guard`**
AI 很容易看你桌上亂，就順手把隔壁房間也掃了。

**6. 一次把所有 skill 都用滿**
新手最好的節奏不是「全餐」，而是先練熟核心幾顆。

---

## 三個起步指令練熟後，再養成五個習慣 {#新手最推薦先熟的-5-顆}

官方現在的起點只有三個：`/office-hours`、`/review`、`/gstack-ship`。先把這三個練熟，再把下面五個習慣一個一個補上。上一版列的是五顆指令，兩顆退役之後，習慣沒有變，叫法變了：

1. `/plan-eng-review`
2. `/review`
3. 像使用者一樣測一次（以前是 `/qa`）
4. 先找原因再修（以前是 `/investigate`）
5. `/freeze`，或加裝 `/guard`

原因很單純，這 5 項最直接對應 AI 開發最常見的風險：規劃不夠硬、merge 前缺少結構檢查、網頁實際沒測、出 bug 時只會亂修、改動範圍失控。

等這套順了，再加入 `/plan-ceo-review` 與設計系 skills，會更有感。想省事的話，`/autoplan --full` 可以直接替你把規劃那幾顆串起來；做的東西碰到金流或登入，再加一次資安檢查。

---

## 常見問題

**Q1：gstack 會不會取代你自己思考？**
不會。它比較像幫你建立一套「該在什麼時候用哪種思考」的節奏。真正的判斷仍然要你做，尤其是產品取捨、商業決策、系統風險接受度。

**Q2：我只是寫小功能，也需要整套流程嗎？**
不一定。小功能可以簡化成：

```text
/plan-eng-review → 開始做 → /review
```

若有 UI，再請它像使用者一樣測一次。gstack 最重要的是節奏感，不是每次都要滿漢全席。

**Q3：skills 沒有出現怎麼辦？**
先確認那個指令是不是在選裝包裡。是的話要先加裝，例如 `./setup --add-include browse`；不是的話，到安裝目錄重新跑 `./setup`，跑完重開 Claude Code。裝好的 `/browse` 還是有問題，可再跑 `bun install --production --frozen-lockfile && bun run build`。若是安裝過舊，可用 `/gstack-upgrade`，或在 `~/.gstack/config.yaml` 開啟 `auto_upgrade: true`。Windows 沒開開發者模式的話，還要記得每次 `git pull` 後重跑一次 `./setup`（原因見上面安裝那節）。

**Q4：我還裝了別的技能包，指令名稱會不會撞？**
會，所以官方留了開關。`./setup --prefix` 會把指令改成 `/gstack-review` 這種帶前綴的名字，`./setup --no-prefix` 則改回 `/review`。選過一次之後，後續升級會記住你的選擇。

**Q5：怎麼知道自己現在是哪一版？**
安裝目錄下的 `VERSION` 檔就是版本號。要直接升到最新版、順便看改了什麼，就跑 `/gstack-upgrade`。本文更新時的最新版是 v1.115.0.0。

**Q6：我是舊版升級上來的，原本的指令會不見嗎？**
從 12 月 2 日的 v1.106.4.0 之前直接升上來，會保留你原有的指令，只移除官方刪掉的那幾個，並告訴你移除了哪些。中間如果升過 v1.106.4.0 到 v1.114.0.0，當時掉的指令不會自己回來，要全部裝回來就跑 `./setup --refresh-registered --pack full`。你自己寫的同名指令不會動。

**Q7：會不會很花額度？**
裝著不用，每個新對話多讀 710 個 token，約 4%。真的跑起來才花得多：`/gstack-ship` 的說明如果整份讀完，大約 6 萬 6 千個 token。[[14]](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/context-bill.md) `/review` 在官方那 11 份改動上，平均一份 9.36 美元；改良過、還沒正式發布的下一版，同一批降到 2.77 美元。[[12]](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-26-geva-995-repaired-review-against-plain-opus/README.md)

---

## 我的實務建議：把 gstack 當成團隊開發規範

如果你只是自己玩，gstack 已經很好用；但它真正發光，是當你把它變成團隊共識的一部分。你可以在 repo 的 `CLAUDE.md` 明確規定：

- 新功能開始前至少跑一次 `/plan-eng-review`
- UI 變更必須像使用者一樣測一次，並附上截圖（以前是必跑 `/qa`）
- merge 前必跑 `/review`
- 高風險模組先 `/freeze`，或加裝 `/guard`
- 不明 bug 先找出原因再修（以前是先 `/investigate`）
- release 時用 `/gstack-ship` 收尾，它會順手修掉這次改動弄舊的文件；要全部巡一遍，再跑 `/document-release`

這樣一來，gstack 就不是「某個人偷偷在用的神奇技能」，而是一條大家都知道怎麼走的開發道路。

---

## 結語

gstack 最值得學的地方，不是它有幾顆指令，也不是哪一顆最炫，而是它把 Claude Code 從「很會寫東西的 AI」變成「有工序、有守門員、有驗證習慣的 AI 開發流程」。

你可以把它想成替 Claude Code 裝上一條生產線。不是讓它寫得更快而已，而是讓它**更像一個能交付的工程團隊**。

這次更新多學到一件事：生產線上的每一個工具，都要說得出「拿掉它，會變差在哪裡」。說不出來的，用一句話就好。

---

## 參考來源

以下連結於 2026 年 12 月 27 日重新核對，對照版本為 gstack v1.115.0.0。

- **[1]** [gstack v1.115.0.0 更新紀錄](https://github.com/garrytan/gstack/releases/tag/v1.115.0.0)
- **[2]** [gstack docs/cut-skills — 被刪掉的指令、測試結果與替代說法](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/cut-skills.md)
- **[3]** [gstack README — 三個起步指令、這一版的測試結果](https://github.com/garrytan/gstack/blob/v1.115.0.0/README.md)
- **[4]** [gstack ARCHITECTURE — persistent browser 與長駐 Chromium daemon 設計](https://github.com/garrytan/gstack/blob/v1.115.0.0/ARCHITECTURE.md)
- **[5]** [gstack docs/install — 安裝、選裝包、團隊模式、Windows](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/install.md)
- **[6]** [gstack docs/hosts — 支援的 agent 與安全檢查的差別](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/hosts.md)
- **[7]** [gstack-evals — 官方測試結果總表](https://github.com/garrytan/gstack-evals/blob/main/README.md)
- **[8]** [gstack docs/skills — `/plan-eng-review`、`/plan-design-review`、`/review` 定位與方法](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/skills.md)
- **[9]** [gstack docs/example-review — `/review` 完整示範](https://github.com/garrytan/gstack/blob/main/docs/example-review.md)
- **[10]** [危險指令檢查的重播測試](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-25-geva-990-destructive-guard-v1-115-0-0/README.md)
- **[11]** [`/review` 與直接說的比較（v1.115.0.0）](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-26-geva-991-review-v1-115-0-0-against-plain-opus/README.md)
- **[12]** [`/review` 下一版與直接說的比較](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-26-geva-995-repaired-review-against-plain-opus/README.md)
- **[13]** [直接請 Opus 5.6 送出 11 個難題](https://github.com/garrytan/gstack-evals/blob/main/wiki/board/2026-12-26-geva-994-plain-opus-shipping-result.md)
- **[14]** [gstack docs/context-bill — 每個指令占用的份量](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/context-bill.md)
- **[15]** [gstack docs/privacy — 使用統計送什麼、不送什麼](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/privacy.md)
- **[16]** [gstack docs/uninstall — 移除](https://github.com/garrytan/gstack/blob/v1.115.0.0/docs/uninstall.md)
- **[17]** [本站的移除紀錄](https://github.com/swanky/swanky.github.io/blob/master/docs/gstack-skills.md)
- **[18]** [gstack AGENTS.md — 以 SKILL.md 組成的 AI engineering workflow](https://github.com/garrytan/gstack/blob/v1.115.0.0/AGENTS.md)
