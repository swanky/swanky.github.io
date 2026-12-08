---
title: "換 AI 工具不用重來：我怎麼讓 Hermes、Claude Code、Codex 共用同一套規則和技能"
seo_title: "AGENTS.md、SKILL.md 怎麼跨工具共用？Claude Code、Codex、Hermes 多 agent 規則與技能管理實作"
date: 2026-12-08
published: false
categories: [technical]
tags: [ai-agent, agents-md, agent-skills, claude-code, codex, hermes, agentic-engineering]
layout: article
use_glightbox: true
cta_context: ai-agent
related_posts:
  - scaffolding-thin-harness-agent-architecture
  - harness-loop-graph-ai-agent-layers
  - hermes-bot-mode-persistent-ai-team
description: "規則寫一次，三個 AI 工具都照做：一份工具中立的總綱、幾行薄入口、共用技能與自動檢查。帶得走和帶不走的分別說清楚。"
keywords: AGENTS.md, SKILL.md, Agent Skills, CLAUDE.md, Claude Code, Codex, Hermes Agent, 多 agent 協作, AI Agent 導入, 規則共用, 技能共用, Interoperable Context, MCP, 廠商綁定, 史旺基, Swanky Studio
extra_css: |
  .post-content .sc-wrap { overflow-x: auto; margin: 20px 0; border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; }
  .post-content .sc-table { min-width: 640px; width: 100%; border-collapse: collapse; font-size: 0.92em; margin: 0; }
  .post-content .sc-table caption { caption-side: top; text-align: left; color: #5F5B53; font-size: 0.92em; padding: 10px 14px 8px; }
  .post-content .sc-table th { background: #FBF3DC; border-bottom: 3px solid #E5A300; text-align: left; padding: 9px 10px; line-height: 1.3; }
  .post-content .sc-table td { border-bottom: 1px solid #EEE9DD; padding: 8px 10px; vertical-align: top; line-height: 1.5; overflow-wrap: break-word; }
  .post-content .sc-table td:first-child, .post-content .sc-table th:first-child, .post-content .sc-yes, .post-content .sc-no { white-space: nowrap; }
  .post-content .sc-table tbody tr:nth-child(even) td { background: #FDFAF3; }
  .post-content .sc-yes { color: #2E8B57; font-weight: 800; }
  .post-content .sc-no { color: #D0573A; font-weight: 800; }
  .post-content .sc-gloss { border: 1px solid #E6E1D6; border-radius: 12px; background: #FDFAF3; padding: 10px 16px; margin: 18px 0; }
  .post-content .sc-gloss summary { cursor: pointer; font-weight: 800; color: #8A5D00; }
  .post-content .sc-gloss dl { display: grid; grid-template-columns: max-content 1fr; gap: 6px 14px; margin: 12px 0 4px; font-size: 0.95em; }
  .post-content .sc-gloss dt { font-weight: 700; }
  .post-content .sc-gloss dd { margin: 0; color: #4A463F; }
  @media (max-width: 600px) { .post-content .sc-gloss dl { grid-template-columns: 1fr; gap: 2px; } .post-content .sc-gloss dd { margin-bottom: 8px; } }
  @media (max-width: 600px) { .post-content .sc-table caption::after { content: "（表格可以左右滑動）"; display: block; color: #8A5D00; font-weight: 700; margin-top: 4px; } }
---

你花了半年，把團隊的 AI 工具調教到會照規矩做事：哪些指令能跑、文案不能寫什麼、交付前要驗什麼。然後公司決定換一家，或多加一家。

這半年寫下來的東西，有多少能帶過去？

2026 年 12 月 7 日，一個叫 Interoperable Context 的網站貼出一封公開信，談的就是這件事。[[1]](https://interoperable-context.org/letter) 信裡主張：使用者寫下來的指令、技能、知識庫和文件，應該能在不同廠商的 agent 之間重複使用；它點名的基礎是 MCP、AGENTS.md、Agent Skills 和 Agent Plugins 這幾個已經在用的標準。頁面的合作者（Collaborators）欄目前列出 OpenAI、Notion、Microsoft、NVIDIA；截至 2026-12-08，名單上沒有 Anthropic。信裡沒有時程，也沒說哪些產品先支援。

信裡有一句我覺得最實在：不是所有資料都需要互通，對話歷史、記憶、個人化設定，使用者和平台都可以合理期待它們留在各自的 agent 裡。[[1]](https://interoperable-context.org/letter)

換句話說，帶得走的，是你**寫下來**的東西。

我自己的網站 repo，平常就有三個 AI 工具輪流進來做事：Claude Code、Codex，還有 Hermes。它們讀檔的方式各不相同，我也不想維護三份規則。這篇記錄我現在的做法：哪些東西放哪裡、怎麼檢查有沒有走樣、被糾正之後怎麼寫回去。公開信講的是方向，這篇講的是一個人能先做到哪裡。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>同一個資料夾，三個工具讀到的檔案不一樣</strong>：Hermes 遇到 AGENTS.md 就不讀 CLAUDE.md；Claude Code 有 CLAUDE.md 就以它為準。共用規則只能放在大家都會讀的那一份。</li>
    <li><strong>一份總綱，幾行薄入口</strong>：AGENTS.md 寫工具中立的專案規則；CLAUDE.md 第一行匯入它，其餘只寫 Claude 專屬的執行方式。衝突時誰優先，寫成明文。</li>
    <li><strong>技能只留一份正本</strong>：用 SKILL.md 格式寫，其他工具要的位置用腳本產生鏡像，測試會比對兩邊有沒有漂移。</li>
    <li><strong>能機械判斷的規則，交給測試</strong>：被糾正一次，教訓優先寫成測試，其次寫進技能或總綱，記憶排最後，因為記憶只有一個工具看得到。</li>
    <li><strong>帶得走與帶不走</strong>：規則、技能、知識庫、檢查腳本是純文字，換工具帶得走；記憶和對話歷史留在原平台。重要的結論要從記憶裡搬出來。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">先看懂問題</span><ol class="article-toc-items">
      <li><a href="#loading">同一個資料夾，三個工具讀到的不一樣</a></li>
      <li><a href="#master">一份總綱，幾行薄入口</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">我的做法</span><ol class="article-toc-items">
      <li><a href="#skills">技能只留一份正本，鏡像交給腳本</a></li>
      <li><a href="#lint">能機械判斷的規則，交給測試</a></li>
      <li><a href="#knowledge">知識庫就用 Markdown</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">拿去導入</span><ol class="article-toc-items">
      <li><a href="#portable">帶得走的和帶不走的</a></li>
      <li><a href="#enterprise">企業導入時，我會先做這七件事</a></li>
    </ol></li>
  </ol>
</nav>

<details class="sc-gloss">
  <summary>先看名詞小抄（點開）</summary>
  <dl>
    <dt>Agent（AI 代理）</dt><dd>會自己讀檔、改檔、跑指令，一步步把任務做完的 AI 工具。本文的三個例子是 Claude Code、Codex、Hermes。</dd>
    <dt>repo（程式庫）</dt><dd>一個專案的全部檔案與修改紀錄。</dd>
    <dt>AGENTS.md</dt><dd>放在專案根目錄、寫給 AI 工具看的說明書，像是給 agent 讀的 README。</dd>
    <dt>CLAUDE.md</dt><dd>Claude Code 專用的同類檔案。</dd>
    <dt>技能（skill）</dt><dd>一個資料夾，裡面一份 SKILL.md 寫「什麼時候用、怎麼做」，可以附腳本和參考檔。AI 需要時才整份讀進來。</dd>
    <dt>MCP</dt><dd>讓 AI 工具連接外部資料與服務的共通介面。</dd>
    <dt>測試／lint</dt><dd>自動檢查有沒有違反規則的程式，跑一次就知道過或不過，不靠誰記得。</dd>
  </dl>
</details>

## 同一個資料夾，三個工具讀到的不一樣 {#loading}

很多人以為「在專案裡放一份規則檔」就夠了。問題是，每個工具找規則檔的方式不同，而且不一定會讀你以為它讀了的那一份。

我把三個工具的官方文件翻出來對照：

<div class="sc-wrap">
<table class="sc-table">
  <caption>三個工具怎麼找專案規則與技能（依各家官方文件，查核日 2026-12-08）</caption>
  <thead><tr><th>工具</th><th>專案規則檔</th><th>同時有 AGENTS.md 和 CLAUDE.md 時</th><th>技能放哪裡</th></tr></thead>
  <tbody>
    <tr><td><strong>Claude Code</strong></td><td>CLAUDE.md；新版也能直接讀 AGENTS.md</td><td>預設只讀 CLAUDE.md。CLAUDE.md 裡寫一行 <code>@AGENTS.md</code>，就會把 AGENTS.md 一起載入 <a href="https://code.claude.com/docs/en/memory">[4]</a></td><td><code>.claude/skills/</code> <a href="https://code.claude.com/docs/en/memory">[4]</a></td></tr>
    <tr><td><strong>Codex</strong></td><td>AGENTS.md <a href="https://agents.md/">[2]</a></td><td>讀 AGENTS.md</td><td>從目前資料夾一路往上，掃每一層的 <code>.agents/skills/</code> <a href="https://learn.chatgpt.com/zh-Hant/docs/build-skills">[5]</a></td></tr>
    <tr><td><strong>Hermes</strong></td><td>.hermes.md、AGENTS.md、CLAUDE.md 等都認得</td><td>只載入一種，先找到先用：AGENTS.md 排在 CLAUDE.md 前面，所以讀 AGENTS.md <a href="https://hermesagent.com/docs/user-guide/features/context-files">[7]</a></td><td>自己的技能目錄；另可用 <code>external_dirs</code> 掃描共用目錄 <a href="https://hermesagent.com/docs/user-guide/features/skills">[6]</a></td></tr>
  </tbody>
</table>
</div>

這張表最重要的一格，是第三欄。

同一個 repo 裡同時放 AGENTS.md 和 CLAUDE.md，Claude Code 以 CLAUDE.md 為準，Hermes 卻只讀 AGENTS.md、看不到 CLAUDE.md。如果你把「文案不能出現雇主名」這種規則寫在 CLAUDE.md，Claude Code 會照做，Hermes 根本不知道有這條。

所以第一個原則很簡單：**要所有工具都遵守的規則，只能放在所有工具都會讀的那一份。** 以目前三家的讀法，那一份是 AGENTS.md。

順帶一提，Claude Code 的文件寫明，直接讀 AGENTS.md 需要 v2.1.277 以後的版本，有些情境讀不到，這時還是要從 CLAUDE.md 匯入。[[4]](https://code.claude.com/docs/en/memory) 讀法會隨版本改變，這也是我不靠記憶、每次照官方文件核對的原因。

## 一份總綱，幾行薄入口 {#master}

我的做法是把規則分成兩層：

- **總綱**（AGENTS.md）：寫給任何 agent 的專案事實與規則，不提任何工具的名字、權限或指令語法。
- **薄入口**（CLAUDE.md 這類工具專屬檔）：只寫「這個工具怎麼載入總綱、怎麼執行」，不另訂專案規則。

<figure>
  <a href="{{ '/assets/img/technical/shared-agent-context/shared-context-architecture.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="shared-agent-context" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/shared-agent-context/shared-context-architecture-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/shared-agent-context/shared-context-architecture.svg' | relative_url }}" alt="架構圖：Claude Code 透過 CLAUDE.md 匯入 AGENTS.md，Codex 與 Hermes 直接讀 AGENTS.md；AGENTS.md 是唯一的總綱，指向技能正本、Markdown 知識庫與自動檢查三樣共用資產；記憶、對話歷史與個人化設定留在各家平台，帶不走" width="960" height="640"></picture>
  </a>
  <figcaption>自製圖解：我的網站 repo 目前的分工。工具讀檔規則依官方文件 <a href="https://code.claude.com/docs/en/memory">[4]</a><a href="https://learn.chatgpt.com/zh-Hant/docs/build-skills">[5]</a><a href="https://hermesagent.com/docs/user-guide/features/context-files">[7]</a>。</figcaption>
</figure>

### 總綱裡放什麼

我網站的 AGENTS.md 開頭就寫明它是「單一真相來源」，內容大致分成這幾塊：

1. 專案概觀，以及深入文件放在哪裡。
2. 建置、測試、部署的指令，以及「完成」要附什麼證據。
3. 內容規範：語言、用詞、稱謂、哪些字永遠不能出現。
4. 環境事實與既知陷阱：例如哪個背景程序會在操作空檔把檔案改回去。
5. 共用技能的位置與同步方式。
6. 跨 agent 原則：不覆蓋使用者沒提交的變更、不讀機密檔、repo 裡不寫死模型或 API 金鑰。

這些規則不管誰來做都成立，所以放總綱。

### 薄入口裡放什麼

CLAUDE.md 的第一行就是 `@AGENTS.md`，把總綱整份匯入。接下來只寫 Claude Code 才有的東西：什麼時候派子代理、權限與 hook 設定在哪個檔、某些指令要用哪個 shell 跑、哪些文件在什麼情境才讀。

另一個工作區我用了不同的檔名：總綱叫 AI_GUIDE.md，CLAUDE.md 和 AGENTS.md **兩個都是**薄入口，各自寫一句「先完整讀 AI_GUIDE.md；本檔與它衝突時，以 AI_GUIDE.md 為準」。檔名不重要，重要的是只有一份正本，其他都指向它。

### 衝突時誰優先，要寫成明文

規則一多，一定會打架。我在 CLAUDE.md 裡寫死一條順序：

**使用者當下的指示 ＞ 薄入口 ＞ 總綱 ＞ 細部作業文件 ＞ 記憶。**

薄入口排在總綱前面，看起來奇怪，但它只能管「怎麼執行」。總綱同時寫著：薄入口不得另訂和總綱衝突的專案規則，真的衝突就當成錯誤，修掉低優先的那一份。順序只負責當下怎麼判，不代表衝突可以一直留著。

沒寫明的話，agent 遇到兩條互相矛盾的規則，會自己挑一條，而且每次挑的可能不一樣。

## 技能只留一份正本，鏡像交給腳本 {#skills}

規則講「不能做什麼」，技能講「這件事怎麼做」：怎麼把 LinkedIn 文章逐字搬上網站、怎麼畫站上的圖解、怎麼用瀏覽器驗證頁面。我網站 repo 目前有十一個這樣的技能。

技能用的是 Agent Skills 格式：一個資料夾，裡面至少有一份 SKILL.md，開頭用 YAML 寫 `name` 和 `description`，下面是 Markdown 寫的做法，可以附腳本和參考檔。[[3]](https://agentskills.io/specification) 規格裡有個設計很關鍵：工具啟動時只讀每個技能的名稱和描述，真的要用時才把整份說明載入。[[3]](https://agentskills.io/specification) 技能多了，也不會一開場就塞滿 AI 的工作記憶。

麻煩在於三個工具找技能的地方不同。我的分工是：

- **正本**放 `.agents/skills/<名稱>/`，Codex 本來就會掃這裡。[[5]](https://learn.chatgpt.com/zh-Hant/docs/build-skills)
- **Hermes** 在使用者層設定裡用 `external_dirs` 加掃這個目錄。[[6]](https://hermesagent.com/docs/user-guide/features/skills)
- **Claude Code** 讀 `.claude/skills/`，所以由一支腳本 `tools/sync-agent-skills.mjs` 把正本複製過去，產生鏡像。

鏡像最怕有人（或某個 agent）順手改了鏡像、沒改正本，兩邊從此分岔。所以同一支腳本有 `--check` 模式：逐位元組比對兩邊，有任何差異就回報失敗。這個檢查掛在 `npm test` 裡，每次跑測試都會順便驗一次。規則檔也寫明：鏡像兩邊都不准手改，改正本再重跑同步。

方向反過來也行。另一個工作區的正本放在 `.claude/skills/`，`.agents/skills/` 裡放的是指回正本的轉接檔。我兩邊都用過，結論是方向無所謂，**只有一份能改、另一份能被機器檢查**才是重點。

還有兩件小事，讓技能真的能跨工具：

- **技能裡的工具名要寫成能力，不寫成某家的指令。** 另一個工作區的 Codex 入口特別寫了一段翻譯規則：舊技能裡出現的 `Bash`、`Read`、`Write` 當成能力描述，用當下環境可用的工具達成；「Claude」若是指執行者，就讀成「目前的 AI agent」。新寫的技能，我盡量一開始就寫成工具中立。
- **外部裝來的技能，記下來源與雜湊值。** 兩個工作區都有一份 `skills-lock.json`，記錄每個第三方技能從哪個 repo、哪個路徑來，以及內容的雜湊值。技能本質上是給 AI 執行的指令，來路要查得到，被改過要看得出來。

## 能機械判斷的規則，交給測試 {#lint}

規則寫得再清楚，AI 還是會漏。不是它故意的，而是規則一長，總有幾條在某次任務裡沒被想起來。

我的對策是：**能用程式判斷對錯的規則，就不要只寫在規則檔裡期待 AI 記得。** 網站 repo 的 `npm test` 裡有幾個例子：

- **用詞**：RWA 的中文站上一律寫「現實世界資產」，另一種常見譯法不准出現。這條原本只寫在規則檔，現在由測試掃過所有公開頁面，出現就失敗。（所以這一段我也沒辦法把那個譯法寫出來給你看。）
- **技能鏡像**：上一節的 `--check`。
- **標題層級**：頁面標題有沒有跳級。
- **部署大小**：網站部署產物有上限，測試守著「被排除不部署的檔案，不能是別的頁面的備援圖」。
- **專欄格式**：另一支檢查腳本核對每篇專欄有沒有摘要、目錄連結對不對得上章節、來源編號有沒有對應。

這些檢查對三個工具一視同仁。誰改壞了，測試就紅，不管它讀規則時有沒有讀到那一行。

### 被糾正一次，就寫回大家都讀得到的地方

光有測試還不夠。真正讓這套東西越來越準的，是被糾正之後的處理方式。

我有一個叫 retro 的技能，專門處理「交付和我要的有落差」這種時候。它的規定很硬：不准用道歉開場，第一句就寫落差本身；接著找根因，然後選一個修補層級，**能用強的就不用弱的**。

<figure>
  <a href="{{ '/assets/img/technical/shared-agent-context/correction-loop.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="shared-agent-context" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/shared-agent-context/correction-loop-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/shared-agent-context/correction-loop.svg' | relative_url }}" alt="流程圖：被指出落差後，先還原事實、找根因，再選修補層級，依序是測試或腳本、技能步驟、總綱路由、記憶；改完要證明測試先失敗後通過，下一次不論哪個工具接手都會讀到同一條規則" width="960" height="470"></picture>
  </a>
  <figcaption>自製圖解：我網站 repo 裡 retro 技能的修補順序。</figcaption>
</figure>

四個層級由強到弱是：

1. **測試或腳本**：寫進 `npm test`，失敗訊息直接寫正確做法。要先證明它在這次的錯誤上**真的會失敗**，修好後才會通過。
2. **技能的步驟或檢查清單**：寫進 SKILL.md 正本，三個工具都會載入。
3. **總綱的路由**：在 AGENTS.md 或薄入口補一條「遇到什麼情況，先讀哪份文件」。
4. **記憶**：最後手段。

記憶排最後，理由跟那封公開信講的是同一件事：記憶留在平台裡。我在 Claude Code 存的記憶，Codex 和 Hermes 看不到；換一台電腦、換一個帳號，可能連 Claude Code 自己都看不到。retro 技能裡就寫著這句：教訓只留在記憶裡，其他工具和沒讀到那則記憶的 session 都看不到。

所以我會定期把記憶裡反覆出現的教訓「升級」成檔案：變成測試、變成技能裡的一個步驟，或變成總綱的一行。記憶是暫存區，不是正本。

## 知識庫就用 Markdown {#knowledge}

規則和技能之外，還有一大塊是「背景知識」：網站架構怎麼分、設計語言是什麼、品牌手冊怎麼規定語氣。

這些我全部用 Markdown 寫，放在 repo 裡：

- **網站 repo**：`docs/` 底下有架構說明、設計系統和品牌手冊。公開的幾份跟著網站 repo 走；品牌手冊這類私人文件，放在 `docs/` 裡另一個不公開的 git repo 管版本。技能需要時直接寫路徑叫 AI 去讀，例如專欄技能會要求先讀品牌手冊的語氣與審稿清單。
- **Hermes 工作區**：這是我放個人品牌素材的地方，目錄就是一條管線。`00_inbox` 收原始素材，整理成 `10_knowledge` 的知識卡，再長成 X 與 LinkedIn 的貼文，最後回饋到網站。最上層的 AGENTS.md 只寫邊界和流程，細節交給 README。

選 Markdown 不是因為它多厲害，而是它**夠笨**：

- 每個 agent 都能用最基本的讀檔工具打開，不需要專屬外掛或資料庫權限。
- 進 git 就有 diff。AI 改了知識庫的哪一句，我審得到，也還原得回去。
- 沒有任何一家廠商的格式要轉。哪天換工具，資料夾整包搬走就好。

缺點也要講：Markdown 沒有權限分級，放進 repo 的東西，能讀 repo 的 agent 都讀得到。所以機密、金鑰、私人資料一開始就不放進這些目錄。這一條寫在總綱裡，不能只靠 AI 自律。

## 帶得走的和帶不走的 {#portable}

回到開頭的問題：換工具那天，什麼帶得走？以我現在這套整理成表：

<div class="sc-wrap">
<table class="sc-table">
  <caption>換 AI 工具時，哪些東西帶得走</caption>
  <thead><tr><th>東西</th><th>放在哪</th><th>換工具時</th><th>怎麼降低損失</th></tr></thead>
  <tbody>
    <tr><td>專案規則</td><td>AGENTS.md（總綱）</td><td class="sc-yes">帶得走</td><td>工具專屬的內容留在薄入口，換工具時只重寫幾行</td></tr>
    <tr><td>技能</td><td>SKILL.md 正本＋鏡像</td><td class="sc-yes">帶得走</td><td>技能裡寫能力，不寫某家的工具名；同步檢查進測試</td></tr>
    <tr><td>知識庫</td><td>repo 裡的 Markdown</td><td class="sc-yes">帶得走</td><td>機密不放進去</td></tr>
    <tr><td>自動檢查</td><td><code>npm test</code>、檢查腳本</td><td class="sc-yes">帶得走</td><td>跟 AI 工具無關，誰改壞都會紅</td></tr>
    <tr><td>工具專屬設定</td><td>權限、hook、MCP 連線設定</td><td>要重設</td><td>設定檔各家格式不同；MCP 伺服器本身可共用，連線設定要各寫一份</td></tr>
    <tr><td>記憶</td><td>各家平台</td><td class="sc-no">帶不走</td><td>反覆出現的教訓定期升級成測試、技能或總綱</td></tr>
    <tr><td>對話歷史</td><td>各家平台</td><td class="sc-no">帶不走</td><td>做出的決定寫進檔案或 commit 訊息，不留在對話裡</td></tr>
  </tbody>
</table>
</div>

公開信把記憶和對話歷史劃在「可以不互通」那一邊，我同意。[[1]](https://interoperable-context.org/letter) 這些東西跟模型、帳號、隱私綁得太緊，硬要互通反而危險。但這代表一件事：**留在記憶和對話裡的知識，本來就不屬於你的組織。** 你要的話，就得自己把它寫出來。

## 企業導入時，我會先做這七件事 {#enterprise}

一個人管三個工具是這樣，換成一個團隊、一個組織，道理一樣，只是代價更大。如果是我來導入，我會先做這幾件事：

1. **盤點每個工具實際讀哪些檔。** 照官方文件核對，並看啟動訊息裡實際載入了什麼，不要憑印象。上面那張表就是這樣來的。
2. **共用規則寫進工具中立的總綱。** 各工具的入口只寫載入方式與執行細節，入口的行數越少越好。
3. **衝突順序寫成明文。** 誰優先、衝突時改哪一份，一行寫清楚。
4. **技能只留一份正本，同步檢查放進 CI。** 外部技能記來源與雜湊值，跟管第三方套件一樣。
5. **規則能測就測。** 每次被糾正，先問這條能不能寫成檢查；能的話，規則檔裡就不用再多寫一段請 AI 小心。
6. **知識庫用純文字進版控。** 權限跟著 repo 走，機密從源頭就不放進去。
7. **把記憶和對話紀錄當成會消失的東西。** 重要的決定定期搬進檔案。

最後補一個限制，免得這篇聽起來太順：同一份總綱，不同模型照做的程度不一樣。總綱讓「規則只有一份」，不保證「三個工具做得一樣好」。補上這段落差的，是第 5 點的自動檢查，以及人在關鍵處的審查。

這封公開信沒有時程，連署名單也還在長。標準什麼時候真的互通，不是使用者能決定的事。使用者能決定的，是今天把規則寫在哪裡。

## 參考資料

所有連結於 2026-12-08 開啟查核；各工具的讀檔規則會隨版本更新，以官方文件最新版為準。

- **[1]** [Interoperable Context：Promoting greater choice across the AI ecosystem（公開信，頁面標示 Last updated December 7, 2026）](https://interoperable-context.org/letter)
- **[2]** [AGENTS.md：A simple, open format for guiding coding agents](https://agents.md/)
- **[3]** [Agent Skills：Specification](https://agentskills.io/specification)
- **[4]** [Claude Code Docs：How Claude remembers your project](https://code.claude.com/docs/en/memory)
- **[5]** [ChatGPT Learn：建立技能（Codex 從哪些位置載入本機技能）](https://learn.chatgpt.com/zh-Hant/docs/build-skills)
- **[6]** [Hermes Agent Docs：Skills System](https://hermesagent.com/docs/user-guide/features/skills)
- **[7]** [Hermes Agent Docs：Context Files](https://hermesagent.com/docs/user-guide/features/context-files)
