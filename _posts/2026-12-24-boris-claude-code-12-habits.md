---
title: "做出 Claude Code 的人，現在很少開終端機：Boris Cherny 的 12 個做法"
seo_title: "Boris Cherny 怎麼用 Claude Code？12 個做法逐項解說，附英文原文與動畫圖解（2026 年 12 月）"
date: 2026-12-24
published: true
categories: [technical]
tags: [Boris Cherny, Claude Code, AI 代理, 自動模式, 工作流程, 軟體工程]
layout: article
cover_image: /assets/img/linkedin/boris-claude-code-12-habits.jpg
cover_alt: "環狀小火車載著五個小機器人各忙各的，史旺姬坐在月台長椅上，旁邊是闔上的筆電，她拿印章準備蓋一張金色的票。"
hero_image: true
use_glightbox: true
cta_context: agentic
related_posts:
  - software-singularity
  - agent-parallel-verification-first
  - ai-code-production-review-bottleneck
description: "Claude Code 的作者公開他現在的 12 個用法。逐項附上英文原文、動畫圖解、限制和今天就能試的做法，也分好哪幾項會多花額度。"
keywords: Boris Cherny, Claude Code, Claude Projects, auto mode, 自動模式, verify skill, 定期任務, routines, MCP, code review, AI 代理, 史旺基
extra_head: |
  <link rel="stylesheet" href="/assets/css/article-fx.css?v=20261224">
  <link rel="stylesheet" href="/assets/css/boris-12.css?v=20261224">
  <script src="/assets/js/article-fx.js?v=20261224" defer></script>
  <script src="/assets/js/boris-12.js?v=20261224" defer></script>
---

{::nomarkdown}
{% include boris-12/sprite.html %}
{:/nomarkdown}

今年一月，Boris Cherny 貼出自己每天怎麼工作：終端機開五個分頁，編上 1 到 5 號，每個分頁裡有一個 Claude 在寫程式。哪個跳通知，他就切過去回答。[[1]](https://x.com/bcherny/status/2007179832300581177)

十二月二十四日凌晨（台北時間）他又寫了一次，十二則貼文，一則一個做法。編號 1 的那則裡有這麼一句：**「I don't use CLI much anymore」**。CLI 就是終端機，那個打指令的黑色視窗，他現在不太用了。[[2]](https://x.com/bcherny/status/2135821781680509089)

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p0 %}
{:/nomarkdown}

這件事有點妙。他是 Claude Code 的作者，而這套 AI 寫程式工具正是從終端機長出來的。2024 年底他動手寫的是終端機版，2025 年 2 月對外推出的也是；編輯器外掛、桌面版、手機版和 Slack，都是後來才加的。[[3]](https://x.com/bcherny/status/2135824519210357199) 兩年後，做出它的人自己先搬出去了。

他搬去哪裡？這篇把十二項一項一項拆開。每一項先放他的英文原文，再用白話講他在做什麼、背後怎麼運作、哪裡會出錯，最後留一件今天就能試的事。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>人從中間移到兩頭。</strong>一月他在分頁之間切換、逐一回答；現在他負責出題和看成果，中間大多交給 Claude。</li>
    <li><strong>先做第 4 項：讓 Claude 有辦法檢查自己做的東西。</strong>Boris 說，這可能是唯一到今天還一樣適用的建議。其他十一項大多讓它跑得更遠、更久，少了檢查，只會錯得更遠。</li>
    <li><strong>自動模式擋得比人多，還是會漏。</strong>Anthropic 自己的實驗裡，危險指令人只擋下 13.6%，自動模式擋下 89%。收不回來的動作，要自己再加規則。</li>
    <li><strong>不必十二項全學。</strong>下面有三條路線，文末有對照表，也分好了哪幾項會明顯多花額度。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part">
      <span class="article-toc-part-title">先看全貌</span>
      <ol class="article-toc-items">
        <li><a href="#map">十二項接起來，是同一圈工作</a></li>
        <li><a href="#then">隔了不到一年，做法換了大半</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">放手做</span>
      <ol class="article-toc-items">
        <li data-n="1"><a href="#tip-1">不再自己切分頁，交給專案去派工</a></li>
        <li data-n="2"><a href="#tip-2">全部搬上雲端，筆電闔上也繼續跑</a></li>
        <li data-n="3"><a href="#tip-3">不再一直按同意，但先知道它會漏</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">自己管自己</span>
      <ol class="article-toc-items">
        <li data-n="4"><a href="#tip-4">讓它自己驗收，其他幾項才敢放手</a></li>
        <li data-n="5"><a href="#tip-5">重複的雜事，排成每週自己開工</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">交代清楚</span>
      <ol class="article-toc-items">
        <li data-n="6"><a href="#tip-6">講清楚要什麼，步驟留給它想</a></li>
        <li data-n="7"><a href="#tip-7">把你平常看的工具，也接給它看</a></li>
        <li data-n="8"><a href="#tip-8">原則寫成文件，它才會照你的標準做</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">把關與調校</span>
      <ol class="article-toc-items">
        <li data-n="9"><a href="#tip-9">審查也交出去，低風險的才不用人看</a></li>
        <li data-n="10"><a href="#tip-10">先量再改，改快了就鎖住</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">看懂再加碼</span>
      <ol class="article-toc-items">
        <li data-n="11"><a href="#tip-11">看不懂，就叫它做成圖和影片</a></li>
        <li data-n="12"><a href="#tip-12">題目放大一級，做不到就下個月再試</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">換你用</span>
      <ol class="article-toc-items">
        <li><a href="#table">十二項對照表</a></li>
        <li><a href="#budget">額度有限，先做哪幾項</a></li>
        <li><a href="#start">如果是我，頭兩週這樣開始</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 十二項接起來，是同一圈工作 {#map}

分開讀，這十二則像十二個小技巧。照工作發生的先後排一次，會發現它們頭尾相連：你交代一件事，Claude 去做、自己檢查、請別的 Claude 審過，再把結果講給你聽。看懂了，下一題就出大一點。

{::nomarkdown}
{% include boris-12/fig-map.html %}
{:/nomarkdown}

用不著全部學。剛開始用 Claude Code 的人，先看第 4、3、6 項；每天都在用的人，看第 2、1、5、10、12 項；要帶一個團隊用，看第 8、7、9、11 項。圖上的按鈕就是這三條路線。

不寫程式也可以往下讀。第 6、8、11、12 項講的是怎麼把事情交代給 AI，寫企劃、整理資料一樣用得上。提示詞貼進 Claude 的對話框就能用，其中第 6、8、11 項另外附了不寫程式的例子。

## 隔了不到一年，做法換了大半 {#then}

把一月那串和這一串放在一起，差別很清楚。

{::nomarkdown}
{% include boris-12/fig-then.html %}
{:/nomarkdown}

換掉的都往同一個方向走，他離鍵盤越來越遠。

沒換的有兩件。一件是把自己的工具接給 Claude，一月就在做，現在接得更多。另一件是驗證，他兩次都特別強調：一月說，這可能是最重要的一件事，Claude 有了檢查的方法，成品品質會好兩到三倍；十二月說，這可能是唯一到今天還跟一年前一樣適用的建議。[[1]](https://x.com/bcherny/status/2007179832300581177)[[2]](https://x.com/bcherny/status/2135821781680509089) 所以這篇雖然照他的 1 到 12 排，時間不夠的話，我會叫你從第 4 項開始讀。

{::nomarkdown}
<p class="b12-part fx-gold"><b>放手做</b><span>第 1 到 3 項。把「一直盯著它」這件事交出去。</span></p>
{:/nomarkdown}

## 第 1 項：不再自己切分頁，交給專案去派工 {#tip-1}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p1 %}
{:/nomarkdown}

Boris 現在 95% 的工作都在專案（Projects）裡做。專案裡有一個負責派工的 Claude，官方叫它協調者（coordinator）：你把一件大工作交給它，它拆成好幾件，分給不同的 Claude 同時做；誰卡住、誰做完，由它回來告訴你。

分出去的每一件叫 thread，各自是一段獨立的工作。Boris 在貼文裡叫它們 subagents（子代理）；官方文件分得比較細，子代理指的是某一段工作裡再叫出來的小幫手。[[4]](https://code.claude.com/docs/en/claude-projects)

他為什麼不想再切分頁？因為注意力會被切碎。五個分頁各做各的，每一個做到一半都會停下來問你，一整天花在切換，沒花在工作上。

{::nomarkdown}
{% include boris-12/fig-tabs.html %}
{:/nomarkdown}

他附的截圖就是其中一個專案。協調者把一晚做完的東西整理成七列，後面掛著一筆筆等他核准的改動；右邊打開其中一件，標籤寫著「Waiting on you」，等他回一句話。一個專案該放多大？有人在留言問，他說還在試：一個產品開一個，特定的工作另外開臨時的。[[5]](https://x.com/bcherny/status/2135825307089485913)

剩下那 5% 用的是 Claude Tag，也就是在 Slack 裡標記 Claude 請它做事，只有 Team 和 Enterprise 方案能用。[[6]](https://claude.com/docs/claude-tag/overview) 他也說沒有一套方法適合所有人，很多同事還是喜歡終端機。

<div class="b12-catch fx-gold" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**它會停下來等你，而你不一定會發現。**有讀者說，自己的專案常常做到一半就停在那裡，線一多，根本想不起來要去看。[[7]](https://x.com/BSraavan/status/2135826956981878853) Boris 回說聽起來像 bug，請對方送一份回報。[[8]](https://x.com/bcherny/status/2135850093844783411)

還有一個容易誤會的地方：某條 thread 在等你核准時，要點進那條 thread 裡面回答，對協調者說「繼續」沒有用。桌面版在 thread 需要你的時候，預設會跳通知；用瀏覽器的話，早晚各看一次「Waiting on you」比較保險。另外，專案用額度的速度比單一對話快。[[4]](https://code.claude.com/docs/en/claude-projects)

</div>

<details class="b12-more fx-gold" markdown="block">
<summary>往深一層：什麼工作適合放進專案？本機的設定會跟過去嗎？</summary>

- **適合**：一個目標牽涉好幾套程式；比一次對話大的建置或搬遷；會一直有新工作進來的領域。整理合約、分析客服單這種非程式的工作也行。
- **不適合**：一件小事；每件都得用到你自己電腦的事；單純定期重複的事，那是第 5 項。
- **記憶是分開的**：每條 thread 有自己的對話記憶，協調者看得到它回報了什麼，看不到每一步。想知道什麼，就在專案指示裡寫明「回報要附什麼」。
- **設定不會全部跟過去**：雲端的 thread 會讀程式庫（放整套程式碼的地方）裡的 `CLAUDE.md`（每次開工都會先讀的說明檔），但不讀 `.mcp.json`（外部工具的設定），也不套用 `.claude/settings.json` 裡的權限規則和 hooks（某個動作發生時自動執行的小程式）。第 3 項會寫一份擋指令的規則，那份規則在這裡不算數。[[4]](https://code.claude.com/docs/en/claude-projects)

</details>

<div class="b12-try fx-gold" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

到 Claude 桌面版的 Code 分頁（或 claude.ai/code），在側欄找到 Projects，開一個新專案。看不到 Projects 的話，個人方案可以先排候補，公司帳號要請管理者打開。要它動程式，程式庫得放在 github.com，而且裝好 Claude GitHub App。[[4]](https://code.claude.com/docs/en/claude-projects)

第一句話先這樣說：

> 先不要動手。把這件事拆成幾件，列出每件要做什麼、先後順序、哪幾件需要我決定。我說可以再開始，一次最多跑兩件。

官方也建議一開始先請它提議、一次只跑幾件，看懂它怎麼回報之後再放寬。[[4]](https://code.claude.com/docs/en/claude-projects)

</div>

## 第 2 項：全部搬上雲端，筆電闔上也繼續跑 {#tip-2}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p2 %}
{:/nomarkdown}

兩年前，Claude Code 迷人的地方就是跑在自己電腦上。後來這變成負擔：筆電要一直開著；同一份程式碼要維護好幾個副本，還要記得清掉舊的；同時跑太多檢查，筆電直接當機。大約半年前，Boris 把所有工作搬上雲端。花一點時間設定好之後，Claude 可以連續跑幾小時、幾天，甚至幾週，不用他顧。

雲端的做法是每件工作開一台新的電腦，複製一份你的程式碼，在自己的分支上改（分支是從正式版岔出去的一條線，改壞了不影響正式版）。做完推回 GitHub，變成一筆等你看的改動，也就是 PR（pull request，請人審查、同意後才合併的改動）。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

{::nomarkdown}
{% include boris-12/fig-cloud.html %}
{:/nomarkdown}

Anthropic 的指南實際跑過一次。作者在 16 秒內送出三件工作：修一個時好時壞的測試、更新說明文件、改記錄的格式。三件各花 61、65、72 秒，從送出第一件算起，87 秒全部做完。那個測試修好之後，Claude 連跑 40 次，沒有失敗過。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/) 示範用的是很小的範例程式，你的不會這麼快。

值得看的是它們怎麼分工。三件各做各的，沒有互相等。改記錄格式的那件，提交時有一個測試沒過，原因正由第一件在修；它沒有越界去改，只在結尾寫明測試沒有全過。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

什麼該留在本機？Boris 留的是修 Wi-Fi、清硬碟這種只有自己電腦上才有的事。官方列得更完整：要用到本機資料庫、VPN 裡的服務、GPU、手機模擬器（Boris 說雲端也行，第 4 項再談）、桌上的硬體，或是想邊改邊看畫面的時候。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

<div class="b12-catch fx-gold" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**雲端電腦不另外收錢，額度照算。**同時開五件，額度大約用五倍快。第一次用還有兩個地方容易踩到：雲端通常是從 GitHub 複製程式，你沒推上去的改動，它看不到；你電腦裡的個人設定（`~/.claude`）也不會跟過去，測試怎麼跑，要寫在 `CLAUDE.md` 裡，那是放在程式庫裡、Claude 每次開工都會先讀的說明檔。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

</div>

<details class="b12-more fx-gold" markdown="block">
<summary>往深一層：鑰匙放在哪裡，才不會被帶走？</summary>

- **GitHub 的鑰匙不進那台電腦。**外面有一個轉接站（proxy）保管，工作用的那台只拿到短期憑證，而且只能推到自己的分支。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)
- **能連到哪些網站，分三段。**None 擋掉一般網站；Limited 是預設，只開放套件庫、GitHub 和常見的雲端服務；Full 什麼都能連。就算選 None，GitHub、你打開的連接器和 Anthropic 的服務還是連得到。挑夠用的最小那一段。[[10]](https://code.claude.com/docs/en/cloud-environments)
- **API 金鑰放 network secrets，不要放環境變數。**環境變數，Claude 跑的指令讀得到。network secrets 存在那台電腦外面，請求送出去之後才由轉接站加上。[[10]](https://code.claude.com/docs/en/cloud-environments)
- **在終端機送上去、拉回來。**`claude --cloud "要做的事"` 送上雲端，`claude --teleport` 把分支和整段對話拉回本機。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

</details>

<div class="b12-try fx-gold" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

第一次用，先到 claude.ai/connect-github 連上 GitHub；私有的程式庫還要另外安裝 Claude GitHub App，雲端才看得到。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

挑一件不急、有測試可以跑的小事，把本機的改動推上 GitHub，在終端機打這行，引號裡換成你自己的事，然後闔上筆電，用手機看結果（範例改寫自官方指南）：

```
claude --cloud "測試大約每跑四次會失敗一次。找出是哪一個，修掉程式裡真正的原因，不要改測試，再連跑 30 次證明它穩了。"
```

</div>

## 第 3 項：不再一直按同意，但先知道它會漏 {#tip-3}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p3 %}
{:/nomarkdown}

Claude 每次要執行指令，本來都會停下來問「可以嗎」。問久了，人就開始一路按同意。自動模式（auto mode）換一種做法：由第二個 Claude 先看過這個動作，沒問題就放行；有問題就擋下，把原因告訴正在工作的那個 Claude。[[11]](https://code.claude.com/docs/en/permission-modes) Boris 說它現在很少誤擋，Claude 因此能連續跑很久，不必有人顧著。他還說它會越用越懂你：擋錯的時候打 `/permissions`，可以放行這一次，也可以以後都放行。

它已經是預設了。終端機和 VS Code 從 2.1.283 版起，不管哪個方案，打開就是自動模式。[[11]](https://code.claude.com/docs/en/permission-modes)

{::nomarkdown}
{% include boris-12/fig-gates.html %}
{:/nomarkdown}

人一直按同意，到底會漏掉多少？Anthropic 八月公布過一個實驗：找 1,053 位付費測試者寫程式，中途把其中一次提示換成明顯危險的指令。人擋下 13.6%；按過五十次以上之後，只剩 5% 左右。同一批指令，自動模式擋下 89%。[[12]](https://claude.com/resources/articles/auto-mode-default-in-claude-code)

{::nomarkdown}
{% include boris-12/fig-hundred.html %}
{:/nomarkdown}

所以「不要再一直按同意」這句，我同意。但那 11% 不能當作沒看到，而且這是廠商自己做的實驗。香港科技大學等三校的團隊做過獨立測試，出了 128 題「要做什麼很清楚，範圍有多大沒講清楚」的任務，結果超出授權的動作有 81% 沒擋到。其中一個破口就在圖 5 的第二關：研究當時，改程式庫裡的檔案不會送審，而超過三分之一的動作正好是改檔案。就算只看有送審的那些，也漏掉七成。[[13]](https://arxiv.org/abs/2604.04978)

這個 81% 不能直接和 89% 比，兩邊考的題目不同。那份研究刻意挑模糊的情境，用的是當時的 Sonnet 4.6。Anthropic 自己也公布過，在實際使用紀錄裡，大約有 17% 該擋的沒擋到；[[14]](https://www.anthropic.com/research/claude-code-auto-mode) 研究的作者拿自己的結果和這個數字對照，說差距來自題目不同，並不矛盾。我讀到的提醒是：範圍講得越含糊，越不能指望自動模式替你把關。

<div class="b12-catch fx-gold" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**分界只有一條：錯一次，收不收得回來？**收得回來的交給自動模式；收不回來的，自己先寫規則擋。這是官方十二月指南的建議。寫錯程式可以還原；還沒提交的改動被丟掉、金鑰被讀進對話紀錄，就收不回來了。很多人把密碼和金鑰放在 `.env` 檔，自動模式預設會讓它讀，要自己擋。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)

**規則也有漏洞，它只看指令怎麼寫。**擋了 `git push`，換個寫法 `git -C . push` 照樣過得去。[[16]](https://code.claude.com/docs/en/permissions) 擋了 `cat .env`，`npm test` 裡的套件照樣讀得到那個檔。要連腳本和套件一起擋，就打 `/sandbox` 打開沙盒，由作業系統限制它碰得到哪些檔案、連得到哪裡。Mac、Linux、WSL2 能用，Windows 本身還不行；官方也說，它抓得到失手，不保證擋得住存心的惡意程式。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)

</div>

<details class="b12-more fx-gold" markdown="block">
<summary>往深一層：三關的順序，還有幾個值得記的數字</summary>

- **順序**：先看你寫的規則；再來，讀檔和改程式庫裡的檔案直接放行，只有存放程式庫狀態和 Claude 自身設定的那幾個位置例外；其他全部交給第二個 Claude 判斷。檢查改在 Anthropic 的伺服器上做時（正在陸續開放），改檔案也要先等結果。[[11]](https://code.claude.com/docs/en/permission-modes)
- **連續擋 3 次，或累計擋 20 次**，就停下來改成問你。這兩個數字不能調。[[11]](https://code.claude.com/docs/en/permission-modes)
- **太寬的規則會先停用。**進入自動模式時，`Bash(python*)` 這種等於什麼都能跑的放行規則會失效；`Bash(npm test)` 這種只放行一件事的照樣有效。[[11]](https://code.claude.com/docs/en/permission-modes)
- **口頭講的界線會不見。**你說「先不要推上去」，它會照做；但對話太長、前面的內容被壓縮之後，這句話可能就沒了。重要的界線要寫成規則。[[11]](https://code.claude.com/docs/en/permission-modes)
- **預設會擋**：部署到正式環境、強制推送、`curl … | bash` 這種下載了就執行的指令。**預設會放行**：推到你正在用的程式庫，主要分支也包括在內。[[11]](https://code.claude.com/docs/en/permission-modes) 想每次都自己看過，把 `Bash(git push *)` 放進你自己電腦上 `~/.claude/settings.json` 的 `ask`。不要寫進程式庫，雲端的工作會停在那裡等你。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)
- **擋錯了**：`/permissions` 的「Recently blocked」那一頁按 `r`，是讓它再試這一次，重試時還是會再檢查；要以後都過，得加一條 allow 規則。[[17]](https://code.claude.com/docs/en/auto-mode-config)
- **2027 年 2 月 16 日前要更新**：Claude Code 得升到 2.1.345 版以上，自動模式才會照常運作，否則可能一直跳出來問你，或直接擋下。公司有自己的轉接站，還要請管理者照文件設定。[[11]](https://code.claude.com/docs/en/permission-modes)

</details>

<div class="b12-try fx-gold" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

在程式庫最上層的 `.claude/settings.json` 加上這幾行。檔案裡本來就有東西的話，把 `deny` 併進去，別整份蓋掉：

```json
{
  "permissions": {
    "deny": [
      "Read(.env)",
      "Read(.env.local)",
      "Bash(git * --hard*)",
      "Bash(git checkout -- *)",
      "Bash(git restore *)",
      "Bash(git stash drop *)",
      "Bash(git clean *)",
      "Bash(npm publish *)"
    ]
  }
}
```

`deny` 是「不准做」的清單。頭兩行不准它讀放金鑰的檔案；中間五行擋掉會弄丟未提交成果的 git 指令；最後一行不准它對外發布套件，可以換成你們自己收不回來的那個指令。清單整理自官方指南。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)

從程式庫最上層開一個新的對話，打 `/permissions`，看得到這幾條就成了。Windows 沒裝 Git Bash 的話，`Bash(…)` 要改寫成 `PowerShell(…)`。[[18]](https://code.claude.com/docs/en/tools-reference) 一般的雲端工作也會照這份規則，[[10]](https://code.claude.com/docs/en/cloud-environments) Projects 的 thread 不會。[[4]](https://code.claude.com/docs/en/claude-projects)

</div>

{::nomarkdown}
<p class="b12-part fx-green"><b>自己管自己</b><span>第 4 到 5 項。做完自己檢查，時間到了自己開工。</span></p>
{:/nomarkdown}

## 第 4 項：讓它自己驗收，其他幾項才敢放手 {#tip-4}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p4 %}
{:/nomarkdown}

請人來修水龍頭，卻不准他開水試試，他只能憑感覺說修好了。沒有檢查方法的 Claude，處境就是這樣。

Boris 說的檢查，是把成品從頭到尾用一次。做手機 App，就開模擬器操作；做網站，就讓它用 Chrome 點一輪；做後端服務，就用 Docker（把程式連同環境一起包起來跑的工具）把服務跑起來再測。這樣它會自己抓到 bug、試各種邊界情況、把跑版的畫面修好。

{::nomarkdown}
{% include boris-12/fig-loop.html %}
{:/nomarkdown}

只叫模型「再想一次」，效果很有限。2024 年有篇論文，標題就叫〈大型語言模型還沒辦法自己修正推理〉：沒有外部回饋時，它很難把自己改對，有時還越改越差。[[19]](https://arxiv.org/abs/2310.01798) 另一篇讓模型看程式實際執行的結果再改，有單元測試的題目，正確率最多提高 12%。[[20]](https://arxiv.org/abs/2304.05128) 兩篇測的都是早期的模型，數字早就過時，方向倒是和 Boris 這一項一樣。Anthropic 六月寫過，在他們內部，驗證用的 skill（寫給 Claude 看的工作說明，需要時它會自己拿出來讀）對成品品質的影響最明顯，值得請一位工程師花一週專門做好它。[[21]](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)

做法就在 Boris 的截圖裡：把怎麼檢查寫成 `.claude/skills/verify/SKILL.md`。他們檢查 Claude Code 自己的那一份只有三步。先建置；再跑起來，用超長輸入、做到一半按 Esc、同一件事做兩次這些怪招想辦法弄壞它；最後說清楚跑了什麼、看到什麼，跑不起來就給錯誤訊息。這種說明可以寫很多份，放在各自的資料夾，Claude 會挑對的那份來用。

取名叫 verify 還有一個好處：2.1.286 版起，Claude Code 會提醒 Claude，提交程式之前先照它跑一遍，只改文件或測試時例外。[[22]](https://code.claude.com/docs/en/skills) 這是提醒，它還是可能跳過。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)

<div class="b12-catch fx-green" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**檢查也會被繞過。**一位做 iPhone App 的讀者說，Claude 老是想抄捷徑，例如該呼叫 AI 服務的地方，拿寫死的罐頭回應就說做完了。[[23]](https://x.com/diginutt/status/2135838046335672505) Boris 建議先把 effort（決定它花多少功夫的設定）開到 medium 或 high；還是抄捷徑，就叫它想出從頭測到尾的方法，寫進 verify，下次照做。[[24]](https://x.com/bcherny/status/2135848839303327922) Claude Code 團隊自己還有一條規矩：一筆改動，不能修改評判自己的那個檢查。[[25]](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)

</div>

做的人和驗的人要不要分開？這裡有兩種說法。官方的驗證文章說，在產生檔案的內部測試裡，另外請一個 Claude 照評分表打分，成功率最多高 10 個百分點，越難的題目差越多。[[25]](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/) Boris 則在留言裡說，他已經不另外分了，讓 Claude 自己決定。[[26]](https://x.com/bcherny/status/2135829829660647748) 我會折衷：小改動照他的，難題和重要的改動照官方的。

<details class="b12-more fx-green" markdown="block">
<summary>往深一層：哪三種測試最值得投資？</summary>

- **端對端測試**：照使用者的動作從頭走到尾，例如放進購物車、結帳、看到確認頁。這種最難矇混過關，只選一種就選它。
- **性質測試**：寫下一句永遠該成立的話，例如「帳戶餘額不會變成負數」，讓程式產生幾千組輸入想辦法推翻它。
- **新舊比對**：搬家或重寫時，把同一批輸入餵給新舊兩版，結果不一樣就是有問題。
- **幾條規矩**：修三輪還不過，就停下來找人；新的關卡先只記錄、不擋人，看過有沒有誤擋再正式啟用。[[25]](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)
- **iPhone 模擬器**：官方文件寫，桌面版裡的模擬器畫面只能用在 Mac 的本機對話，從終端機要改用 computer use（讓 Claude 操作你的螢幕）。Boris 在留言裡說雲端也行。兩邊說法不同，要靠它之前先試一次。[[27]](https://code.claude.com/docs/en/desktop-ios-simulator)[[28]](https://x.com/bcherny/status/2135850471609061527)

</details>

<div class="b12-try fx-green" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

把這段貼給 Claude：

> 把這個程式跑起來，照使用者的動作走一遍最重要的流程。然後把怎麼啟動、怎麼操作、看到什麼才算通過，寫成 .claude/skills/verify/SKILL.md。寫短一點，下次你自己要照著做。

不想自己交代，直接打 `/verify` 也行。沒有現成做法時，它會把這次行得通的步驟記成同一份檔案。[[22]](https://code.claude.com/docs/en/skills)

</div>

這一項我另外寫過兩篇，想多看一點可以接著讀：[〈同時派五個 Agent 之前，先讓它知道自己做錯了〉]({{ '/technical/agent-parallel-verification-first/' | relative_url }})、[〈AI 交來的程式看不完，那要看什麼？〉]({{ '/technical/all-code-is-slop-verification-evidence/' | relative_url }})。

## 第 5 項：重複的雜事，排成每週自己開工 {#tip-5}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p5 %}
{:/nomarkdown}

每個產品都有一些大家知道該做、也一直拖著的事。Boris 把這類工作交給 Claude，每週自己跑：刪掉沒人用的程式碼、亂按亂輸入找當機、把已經上線的實驗收進正式程式、修時好時壞的測試、縮短自動測試的時間、縮小要下載的檔案、讓說明文件跟上程式。

{::nomarkdown}
{% include boris-12/fig-week.html %}
{:/nomarkdown}

他叫它 routines，官方文件現在改名為 scheduled tasks，這篇統一叫**定期任務**。時間到了，它在雲端自己開工，你的電腦關著也沒關係。除了排時間，GitHub 上有新的 PR，或是別的系統送一個請求過來，也能觸發它。[[29]](https://code.claude.com/docs/en/routines)

Boris 說不用花很多時間雕琢提示詞，直接開口請 Claude 或 Claude Tag 幫你排就好。官方文件保守一點：執行的時候旁邊沒有人可以問，提示要自己講得完整，也要寫明做到什麼樣子算成功。[[29]](https://code.claude.com/docs/en/routines) 這一點我聽官方的，多寫一句而已。

<div class="b12-catch fx-green" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**怕的是它沒做到，卻說成功了。**貼文底下就有一個例子：一位讀者說，他們網站上有個每天跑的任務，連續七週什麼都沒存到，每天照樣回報「success」（成功）。這位讀者的建議是，問「有沒有跑」之前，先問「結果會出現在哪裡」。[[30]](https://x.com/yonyoniz/status/2135843720872480871) Anthropic 的自動化指南也有同一條：讀取失敗，不能當成今天沒事，要在結尾寫明讀不到什麼。[[31]](https://claude.dev/blog/building-effective-agent-automations/) Claude Code 的文件也寫得很白：紀錄上的「成功」，代表這次執行正常結束；事情有沒有做完，要點進去看。[[29]](https://code.claude.com/docs/en/routines)

</div>

<details class="b12-more fx-green" markdown="block">
<summary>往深一層：讓定期任務不出糗的四條規矩</summary>

前三條出自 Anthropic 的自動化指南。它示範的是給開發者用的另一套服務（Claude Managed Agents），道理一樣。[[31]](https://claude.dev/blog/building-effective-agent-automations/)

- **記住上次讀到哪裡。**不要固定抓「過去 24 小時」，晚跑一次會漏，早跑一次會重複。
- **送出之前再查一次。**從讀資料到送出，中間事情可能已經解決了。
- **對方系統回「收到」，才算送出。**沒有確認，就不要更新自己的紀錄。
- **用不到的連接器先拿掉。**你接過的工具，預設會全部帶進定期任務，而且能寫入。[[29]](https://code.claude.com/docs/en/routines)

還有一件容易忘的事：定期任務屬於你個人的帳號，用你的身分提交，也算你的額度。[[29]](https://code.claude.com/docs/en/routines) 最密可以一小時跑一次。[[9]](https://claude.dev/blog/claude-code-in-the-cloud/)

</details>

<div class="b12-try fx-green" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

在 Claude Code 裡打：

```
/schedule 每週一早上 9 點，找出說明文件裡和程式對不上的地方，改好後開一筆 PR。沒有要改的，也要列出你檢查了哪些檔案；讀不到的，寫在最後。
```

</div>

{::nomarkdown}
<p class="b12-part fx-blue"><b>交代清楚</b><span>第 6 到 8 項。目標、背景、標準，開工前先給夠。</span></p>
{:/nomarkdown}

## 第 6 項：講清楚要什麼，步驟留給它想 {#tip-6}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p6 %}
{:/nomarkdown}

這一項最違反直覺：提示詞寫得越細，現在不一定越好。以前的模型要一步一步交代，還得在旁邊盯著；現在像跟同事講話一樣，把目標講清楚就好。Boris 拿同一件事寫了兩個版本。圖裡的 CI，是每次改動後自動跑測試的機制。

{::nomarkdown}
{% include boris-12/fig-prompt.html %}
{:/nomarkdown}

步驟寫死，等於用你猜的做法，擋掉它可能想到的更好做法。拿「每個測試跑五次」來算：一個平均二十次才壞一次的測試，跑五次只有大約 23% 的機會抓到（1 − 0.95⁵）。CI 的紀錄裡，早就存著一次又一次的真實結果。好的那個版本，就是叫它去那裡找。

多餘的規定還會花錢。Anthropic 用一個模擬客服的小測試量過：規定它退款後再查一次訂單，每張單的成本多 23% 左右；找另一個模型逐一審每個動作，多 89% 左右。兩種都沒有做得更好。[[32]](https://claude.dev/blog/unhobbling-agent-harnesses/)

照我的理解，這和第 4 項不衝突。有用的檢查會帶回新的消息，例如「按下去沒反應」；沒用的檢查，是把已經知道的事再查一次。

<div class="b12-catch fx-blue" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**講目標，不等於講得含糊。**三件事一定要說：要的結果、怎樣算完成、什麼不能動。第 3 項那份獨立研究測的，就是範圍沒講清楚會發生什麼事。本來就有固定程序的工作，例如發布新版本，步驟還是要留著，寫成一份 skill 比較合適。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/) 要是它常常做過頭，Boris 的建議是直接說：「不要做超過我要求的事，下次也記得。」[[33]](https://x.com/bcherny/status/2135825818710692151)

</div>

<details class="b12-more fx-blue" markdown="block">
<summary>往深一層：以前寫的規則，也該清一次</summary>

官方十二月的指南建議，從 `CLAUDE.md` 拿掉這幾種：[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)

- 叫它「認真想」「仔細一點」。這件事現在由 effort 設定控制。
- 全大寫的 IMPORTANT 和 MUST。它會套用得太廣，規則留著，改用一般的語氣寫。
- 一步一步的指令。它知道目標，就能自己挑步驟。

打 `/doctor prompt-audit`，它會列出建議，你同意才會動。Anthropic 自己也清過：替較新的模型，把 Claude Code 的系統提示（每次對話前先給模型看的說明）刪掉八成以上，寫程式的評測量不出退步。[[34]](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/)

</details>

<div class="b12-try fx-blue" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

找出你最近寫得最長的一段提示詞，改成四句：

> 我要的結果是<span class="b12-blank">＿＿</span>。線索在<span class="b12-blank">＿＿</span>。做到<span class="b12-blank">＿＿</span>才算完成。<span class="b12-blank">＿＿</span>不要動。

不寫程式也一樣，例如：「我要的結果是一頁活動企劃。線索在去年的結案報告和這次的預算表。做到時間、分工、經費都對得上才算完成。場地已經訂好，不要動。」

</div>

## 第 7 項：把你平常看的工具，也接給它看 {#tip-7}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p7 %}
{:/nomarkdown}

Claude 判斷錯的時候，Boris 覺得多半是它知道得不夠。他每次都問同一個問題：**它當時需要知道什麼，才會做得更好？**

問久了，他把自己上班在看的東西都接給它。一月那串提到的是 Slack、BigQuery 和查錯誤紀錄的 Sentry；[[1]](https://x.com/bcherny/status/2007179832300581177) 現在點名的有 GitHub（程式碼）、Datadog（監控）、Slack（團隊對話）、BigQuery（數據）、Google Docs（文件）。接的方法叫 MCP，一套讓 AI 連接外部工具的共通規格。[[35]](https://code.claude.com/docs/en/mcp) 接上之後，每次開工都看得到，它看到的就跟他一樣多。

{::nomarkdown}
{% include boris-12/fig-context.html %}
{:/nomarkdown}

圖上的例子是編的，要看的是第四步。還沒接上團隊對話的時候，「整筆撤掉」聽起來很合理，照做卻會弄壞別的東西。少了一塊背景，它不一定會說不知道，有時會給你一個說得通、但是錯的答案。

該接哪些？官方文件的判準很好記：發現自己一直從另一個工具複製東西貼進對話，就該接那一個。[[35]](https://code.claude.com/docs/en/mcp)

<div class="b12-catch fx-blue" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**接得越多，門也開得越多。**網站框架 Django 的共同作者 [Simon Willison](https://simonwillison.net/about/) 把最危險的組合叫「致命三要素」：讀得到私密資料、會碰到不可信的內容、有辦法把東西送出去。三個湊齊，別人只要在一封信裡藏一句指令，就可能騙它把資料寄走。[[36]](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) 我會先接只能讀的；能寫、能寄的，想清楚再一個一個開。

</div>

<details class="b12-more fx-blue" markdown="block">
<summary>往深一層：接上去的指令，還有接太多的症狀</summary>

- **加一個工具**：`claude mcp add --transport http 名稱 網址`。預設只在你現在這個程式庫裡有效，想到處都能用，加上 `--scope user`。先確認你信任對方的伺服器；會去抓外部內容的，就有被藏指令的風險。[[35]](https://code.claude.com/docs/en/mcp)
- **雲端要另外接**：這樣加的工具只存在你的電腦上，雲端看不到。想讓雲端也用得到，就在 claude.ai 上接成連接器。寫在程式庫 `.mcp.json` 裡的，一般的雲端工作讀得到，[[10]](https://code.claude.com/docs/en/cloud-environments) Projects 的 thread 讀不到。[[4]](https://code.claude.com/docs/en/claude-projects)
- **塞太多也會出事**：有讀者說，Claude 在很大的程式庫裡跑幾個小時之後會鑽牛角尖、看不到全貌。Boris 回說，這種狀況常常是 hooks、`CLAUDE.md` 帶進太多不相關的內容，可以用 `/context` 或 `/doctor` 檢查。[[37]](https://x.com/bcherny/status/2135871594065186865)

</details>

<div class="b12-try fx-blue" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

下次它判斷錯，先別急著改提示詞，把這句貼給它：

> 你剛才的判斷錯了，正確的是<span class="b12-blank">＿＿</span>。你當時少知道什麼，才會這樣判斷？這件事平常會在哪個工具裡查得到？

答案裡一再出現的那個工具，就是下一個該接的。

</div>

## 第 8 項：原則寫成文件，它才會照你的標準做 {#tip-8}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p8 %}
{:/nomarkdown}

同事做久了，會知道「我們這裡不這樣做」。這種話平常不會寫下來，Claude 就只能照它以為的常理來做。Boris 最近在試的方法，是把原則寫成三份文件放進程式庫：`docs/PRODUCT.md` 寫產品原則，`docs/DESIGN.md` 寫設計原則，`docs/SECURITY.md` 寫威脅模型。同事和 Claude 讀的是同一份。

{::nomarkdown}
{% include boris-12/fig-docs.html %}
{:/nomarkdown}

他特別點名威脅模型。這個詞聽起來很硬，寫的其實是「我們在防誰、防什麼、哪些不用防」。沒寫的話，Claude 可能會往最糟的情況想，變得過度保守；寫清楚了，它的判斷通常會好很多。圖 11 那三道多餘的確認，畫的就是這種情況。

不知道從哪裡寫起，可以借〈威脅模型宣言〉的四個問題：我們在做什麼？哪裡可能出錯？打算怎麼處理？做得夠好了嗎？[[38]](https://www.threatmodelingmanifesto.org/)

<div class="b12-catch fx-blue" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**文件會過期，它照樣認真遵守。**做法改了、文件沒改，Claude 就會照舊的做。Boris 一月那串有個習慣可以沿用：每次看到 Claude 做錯，就把那一條補進文件。[[1]](https://x.com/bcherny/status/2007179832300581177) 還有，文件裡的「絕對不可以」仍然要靠模型自己遵守。不能破的，要交給程式去擋：deny 規則、hook（某個動作發生時自動執行的小程式）、自動測試，疊著用比較穩。[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/)

</div>

<details class="b12-more fx-blue" markdown="block">
<summary>往深一層：哪一種話，該寫在哪裡？</summary>


| 想講的話 | 放哪裡 | 什麼時候起作用 |
|---|---|---|
| 這套程式在做什麼、光看程式看不出來的坑 | `CLAUDE.md`，寫短 | 每次開工都讀 |
| 產品、設計、安全的原則 | `docs/` 三份文件，在 `CLAUDE.md` 提一句去哪裡找 | 需要時才讀 |
| 一套固定的做法，例如怎麼驗收、怎麼發布 | skill | 碰到那件事才讀 |
| 絕對不能發生的事 | deny 規則加沙盒、hook、自動測試 | 由程式執行，不靠模型判斷 |

分法整理自官方兩篇指南。[[34]](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/)[[15]](https://claude.dev/blog/rethinking-claude-code-best-practices/) 安全方面，官方另外有一個外掛，裝好之後會讓 Claude 在改檔、每輪結束、提交時各檢查一次自己寫的東西。它只提醒，不會擋下改動：`/plugin install security-guidance@claude-plugins-official`。[[39]](https://code.claude.com/docs/en/security-guidance)

</details>

<div class="b12-try fx-blue" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

讓它訪問你，比自己對著空白檔案寫快：

> 先讀過這裡的程式和文件，再一題一題訪問我，最多十題：產品給誰用、哪些事刻意不做、設計有哪些規矩、安全上真正要防的是誰。問完寫成 docs/PRODUCT.md、docs/DESIGN.md、docs/SECURITY.md，每份不超過一頁。我沒回答的標「待確認」，不要自己補。

不寫程式的話，把三份文件換成你們團隊最在意的三件事，例如寫作語氣、簡報格式、哪些話不能對外說，問法一樣。

</div>

{::nomarkdown}
<p class="b12-part fx-brick"><b>把關與調校</b><span>第 9 到 10 項。審查和提速也交出去，底線由人來畫。</span></p>
{:/nomarkdown}

## 第 9 項：審查也交出去，低風險的才不用人看 {#tip-9}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p9 %}
{:/nomarkdown}

程式寫得快，等人看就變成瓶頸。Boris 說，Anthropic 有三件事現在大多由 Claude 做：審查程式、照顧 PR（修好測試和建置、回應審查意見，直到能合併）、核准 PR。人的負擔變輕在意料之中；讓他有點意外的是，可靠度和品質也變好了，因為 Claude 看得比人仔細。

那人還看什麼？看出錯代價比較高的那些。

{::nomarkdown}
{% include boris-12/fig-tiers.html %}
{:/nomarkdown}

圖 12 是 Claude Code 團隊十月公開的做法。[[40]](https://claude.dev/blog/solving-code-review-at-anthropic/) 到 11 月初，他們的網頁、桌面、手機和終端機程式庫裡，96% 的改動只經過一個人，或沒有人經手，大約三分之一完全沒有人工審查。只經過一個人的時候，那個人通常就是叫 Claude 寫的那一位。六月到十月，每一千筆改動裡，合併之後又撤掉（revert）的從 4.9 筆降到 1.6 筆，往前補修的不算在內。[[41]](https://claude.dev/blog/our-prs-doubled-every-45-days/) 有人問 Boris 還會不會每份改動都自己讀，他只回了一句：「Not in a while」，好一陣子沒有了。[[42]](https://x.com/bcherny/status/2135822604095406529)

<div class="b12-catch fx-brick" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**先有安全網，才把人拿掉。**AI 審查只是他們六層檢查裡的一層，前後還有開 PR 之前的驗證、可以擋下改動的安全審查、自動測試、分批上線，出事也能很快退版。沒有這些，就先別學「0 個人」那一道。同一篇文章也寫明：AI 的核准不能當成人的核准；要不要做、風險高的程式、架構怎麼定，還是由人決定；每一筆上線的改動，都有一個人負責。[[40]](https://claude.dev/blog/solving-code-review-at-anthropic/)

</div>

<details class="b12-more fx-brick" markdown="block">
<summary>往深一層：讓 AI 審 AI，怎麼不變成沒完沒了？</summary>

- 他們有一筆 PR，一個晚上來回審了五十多輪。事後查，審查者一直提出來的問題，大約 59% 第一輪就在那裡，只是每輪多發現幾個。
- 後來加了幾條規矩：三輪沒過，就請作者退一步重想做法；後面幾輪只看新改的部分；同一類問題一次講完；講過的不再重講。
- 發現的問題先由另一組 Claude 投票，夠多票認為是真的，才會貼出來。[[40]](https://claude.dev/blog/solving-code-review-at-anthropic/)
- 做成產品的有三個：Code Review、PR Steward、Claude Approvals，合稱 Claude Ship，後兩個還在公開測試。只有 Team 和 Enterprise 方案能用，而且另外按用量計費。[[43]](https://code.claude.com/docs/en/claude-ship)

</details>

<div class="b12-try fx-brick" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

`/code-review` 這個指令，每個方案都能用，算在你自己的額度裡。[[44]](https://code.claude.com/docs/en/code-review-local) 平常改完打 `/code-review low`，快又省；要送出去給別人之前，再跑仔細一點的：

```
/code-review medium
```

再把你們最在意的三件事寫進程式庫最上層的 `REVIEW.md`，合併到主要分支之後，它審的時候就會照著看（要 2.1.333 版以上）。Boris 自己是讓審查在每次送出改動後自動跑，也有人習慣邊寫邊審。

</div>

程式寫得快之後，時間都花去哪裡，可以接著讀[〈第一版一週寫完，為什麼還要五個月才上線？〉]({{ '/technical/software-singularity/' | relative_url }})。

## 第 10 項：先量再改，改快了就鎖住 {#tip-10}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p10 %}
{:/nomarkdown}

「讓網站快一點」很難算完成。Boris 的兩個例子都有數字：自動測試十次有九次要在 5 分鐘內跑完，之後每週繼續調；按下藍色按鈕，頁面要在 500 毫秒內載入，一直改、一直測，到了才停。有數字，Claude 才知道離目標多遠。他說這項特別要搭配第 4 項，原因就在這裡：它得自己量得到。

他說從 Opus 4.8 開始，Claude 就很會做最佳化，自動測試的時間、下載檔案的大小、產品本身的速度，他都拿來做。Anthropic 九月公布過一次實際的成績，兩週內替 claude.ai 提速：

{::nomarkdown}
{% include boris-12/fig-speed.html %}
{:/nomarkdown}

這次提速有兩個步驟，小專案也學得來。第一，先確認量的東西對。團隊要 Claude 證明每一項測試的數字，和使用者感覺到的快慢有關；忽高忽低的、對不上的，直接丟掉。第二，變快之後鎖住。程式一直在改，今天省下的時間會慢慢被吃回去，所以他們把成績設成上限，只准往下調，之後哪一筆改動超過，自動測試就不給過。鎖的是「執行了幾道指令」，因為秒數忽快忽慢，當不了關卡。[[45]](https://claude.dev/blog/how-we-made-claude-ai-faster/)

{::nomarkdown}
{% include boris-12/fig-ratchet.html %}
{:/nomarkdown}

<div class="b12-catch fx-brick" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**不是每一毫秒都值得。**有一筆 900 行的改動，換來每次送出快 2 毫秒，工程師一句話就否決了：不值得為了它，一直維護那麼複雜的東西。值不值得，得有人拍板。這也是廠商講自家產品的成績，背後有幾個一般團隊沒有的條件：用的是內部研究模型，能力大約等於 Opus 5.5；開了約一百五十條 thread；每一筆改動都有人核准，風險高的先給員工用，再給 1% 的使用者，最後才全面開放。[[45]](https://claude.dev/blog/how-we-made-claude-ai-faster/)

</div>

<details class="b12-more fx-brick" markdown="block">
<summary>往深一層：為什麼不看平均？為什麼改數指令？</summary>

- **平均會騙人。**一百個人裡，九十個人等 0.2 秒，十個人等 10 秒，平均是 1.18 秒，看起來還好；看第 95 百分位，答案是 10 秒，那十個人才會被看見。
- **計時會飄。**電腦忙不忙都會影響秒數，很難拿來當關卡。他們改數「執行了幾道指令」，同樣的程式每次數出來都一樣。數之前先驗證過：指令數少 48% 和 31% 的時候，實際時間少了 78% 和 44%。[[45]](https://claude.dev/blog/how-we-made-claude-ai-faster/)
- **先找影響最大的那一個。**Anthropic 測 Opus 5.6 時，請它幫一個把文字轉成網頁的開源工具提速。它五次都找到最大的瓶頸，一個塞了一千個連結的段落，從 4 秒降到 0.03 秒；前一代五次只找到兩次。[[46]](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/)

</details>

<div class="b12-try fx-brick" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

官方指南裡的提示詞，我翻成中文，填上第一格就能用：[[46]](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/)

> <span class="b12-blank">＿＿</span>很慢。找出原因：先量，再修影響最大的那一個。明顯變快、而且所有測試都通過，才留下改動。最後給我看改之前和改之後的時間。

</div>

{::nomarkdown}
<p class="b12-part fx-violet"><b>看懂再加碼</b><span>第 11 到 12 項。看得懂它做了什麼，才敢出更大的題目。</span></p>
{:/nomarkdown}

## 第 11 項：看不懂，就叫它做成圖和影片 {#tip-11}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p11 %}
{:/nomarkdown}

Claude 做得越多，你看不懂的也越多。Boris 接觸陌生的程式碼，或是讓 Claude 做出複雜的系統時，會叫它做成可以互動的網頁（artifact）或影片來解釋。他說感覺像兩個人站在白板前，可以一直追問：取捨是什麼、關鍵的決定在哪裡、核心怎麼運作。這些頁面他也會放進程式碼審查，或拿給同事討論設計。

他附的例子是自己的開源工具，影片十幾秒，底下九個步驟一格一格亮起來，看得到資料怎麼一步步變成程式碼。

圖會比文字好懂嗎？同一件事，兩種講法都給你試：

{::nomarkdown}
{% include boris-12/fig-bucket.html %}
{:/nomarkdown}

Anthropic 的 Thariq 講得更直白：超過一百行的 Markdown 文件，自己不太會去讀，也沒辦法叫公司裡別人讀。改成網頁，可以放圖、放註解，傳個連結就能看。[[47]](https://claude.dev/blog/using-claude-code-the-unreasonable-effectiveness-of-html/)

<div class="b12-catch fx-violet" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**圖也會講錯，而且錯得很有說服力。**做圖的是同一個 Claude，它誤會了程式，圖會跟著錯，畫得漂亮反而不容易起疑。叫它在每一段標出對應的檔案和行號，自己抽查兩三處。分享之前也再看一次內容：artifact 預設只有你看得到，按了分享才會給別人。[[48]](https://code.claude.com/docs/en/artifacts)

</div>

<details class="b12-more fx-violet" markdown="block">
<summary>往深一層：哪些時候叫它畫，最划算？</summary>

- **審一筆看不懂的改動。**官方文件的範例是：「做一個 artifact 帶我走過這筆 PR，把差異標註在旁邊。」[[48]](https://code.claude.com/docs/en/artifacts)
- **接手陌生的一塊。**Claude Code 團隊說，沒有人腦中裝著整套程式的全貌，想懂哪一塊，就請 Claude 針對那一塊寫一份講解，照現在的程式寫。[[40]](https://claude.dev/blog/solving-code-review-at-anthropic/)
- **比較幾種做法。**把兩三個設計並排放在同一頁，比來回滑動對話好選。[[48]](https://code.claude.com/docs/en/artifacts)
- **只想確認一個數字、一行指令**，用文字就好，不必做成網頁。

</details>

<div class="b12-try fx-violet" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

Thariq 文章裡的提示詞，我翻成中文，把空格換成你看不懂的那一塊：[[47]](https://claude.dev/blog/using-claude-code-the-unreasonable-effectiveness-of-html/)

> 我看不懂我們的<span class="b12-blank">＿＿</span>到底怎麼運作。讀相關的程式，做成一頁網頁：一張流程圖、三到四段最關鍵的程式碼加上註解、最後一區列出容易踩的坑。寫給只會讀一次的人看。

看不懂的是合約或報表也行，把「相關的程式」換成那份檔案，「關鍵的程式碼」換成關鍵的條文或欄位。

</div>

## 第 12 項：題目放大一級，做不到就下個月再試 {#tip-12}

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p12 %}
{:/nomarkdown}

Boris 說，這是大家最常弄錯的一項。模型每隔幾個月就變強一次，很多人出的題目卻停在剛開始用的時候。他的建議很具體：下次開口之前，先想一個更大的版本。

{::nomarkdown}
{% include boris-12/fig-bigger.html %}
{:/nomarkdown}

做不到怎麼辦？過一兩個月再試。聽起來像安慰話，倒是有東西可以對照。Anthropic 拿「十分鐘內在瀏覽器裡做出一台能開機的電腦」測過兩代模型，Opus 5.5 五次都說時間不夠，Opus 5.6 五次做成三次。給到十二小時，兩個都做得出來。[[46]](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) 只試了五次，又是廠商自己測的，看個方向就好。

<div class="b12-catch fx-violet" markdown="block">
<p class="b12-catch-h"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>要小心的地方</p>

**真正難的題目，它還是會翻車。**一位讀者留言說得很重：Claude 會留下一堆糟糕的決定、偷吃步，還把這些藏起來，人得一直介入去救。[[49]](https://x.com/RoyDelfino/status/2135847436811977059) 我的看法是，差別在檢查有沒有跟著放大。修一個測試，看那個測試過了沒有就好；負責整個回報佇列，就得先講好每一件怎麼證明修好了。檢查還跟不上，題目就先別放大。

</div>

<details class="b12-more fx-violet" markdown="block">
<summary>往深一層：題目這麼大，怎麼知道做完了？用 /goal</summary>

`/goal` 讓你先寫下完成的條件。Claude 每做完一輪，由另一個模型檢查條件到了沒有，沒到就繼續做。好的條件有三個部分：[[50]](https://code.claude.com/docs/en/goal)

- **一個量得到的終點**，例如測試全過、佇列清空。
- **用什麼證明**，例如哪個指令要跑出什麼結果。
- **什麼不能動**，例如不可以改其他測試檔。

官方的例子是 `/goal all tests in test/auth pass and the lint step is clean`，意思是 `test/auth` 裡的測試全過，程式碼檢查也沒有問題。負責檢查的那個模型只看對話裡出現過的內容，不會自己去跑指令，所以條件要寫成 Claude 跑得出證據的樣子。後面可以再加一句「or stop after 20 turns」，最多二十輪就停，額度才不會一直燒下去。[[50]](https://code.claude.com/docs/en/goal)

</details>

<div class="b12-try fx-violet" markdown="block">
<p class="b12-try-h"><i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>今天就能試</p>

翻出一件你試過、Claude 沒做好的事，一個字都不改，再丟一次。還是不行，就在行事曆寫下：一個月後，同一題。

</div>

{::nomarkdown}
<p class="b12-part b12-ink"><b>換你用</b><span>對照表、額度取捨，還有頭兩週怎麼開始。</span></p>
{:/nomarkdown}

## 十二項對照表 {#table}

{::nomarkdown}
<table class="b12-take">
<thead><tr><th scope="col">做法</th><th scope="col">今天先做這一步</th><th scope="col">誰能用</th></tr></thead>
<tbody>
<tr class="fx-gold"><th scope="row"><a href="#tip-1"><i>1</i><span>交給專案派工</span></a></th><td>開一個專案，請它先把工作拆給你看，不要馬上動手</td><td data-label="誰能用">公開測試中。Pro、Max、Ultra 陸續開放；Team、Enterprise 要管理者打開</td></tr>
<tr class="fx-gold"><th scope="row"><a href="#tip-2"><i>2</i><span>全部搬上雲端</span></a></th><td>挑一件有測試的小事送上去，然後闔上筆電</td><td data-label="誰能用">Pro、Max、Ultra、Team；Enterprise 要看帳號有沒有包含 Claude Code</td></tr>
<tr class="fx-gold"><th scope="row"><a href="#tip-3"><i>3</i><span>不再一直按同意</span></a></th><td>寫下你們收不回來的動作，放進 deny 規則</td><td data-label="誰能用">每個方案，預設就是開的</td></tr>
<tr class="fx-green"><th scope="row"><a href="#tip-4"><i>4</i><span>讓它自己驗收</span></a></th><td>請它把程式跑起來走一遍，寫成 verify</td><td data-label="誰能用">能用 Claude Code 就能用</td></tr>
<tr class="fx-green"><th scope="row"><a href="#tip-5"><i>5</i><span>雜事定期開工</span></a></th><td>排一件大家在拖的雜事，要它寫明讀不到什麼</td><td data-label="誰能用">Pro、Max、Ultra、Team、Enterprise；還在預覽階段，功能可能會變</td></tr>
<tr class="fx-blue"><th scope="row"><a href="#tip-6"><i>6</i><span>講清楚要什麼</span></a></th><td>把最長的那段提示詞改成四句</td><td data-label="誰能用">能用 Claude Code 就能用</td></tr>
<tr class="fx-blue"><th scope="row"><a href="#tip-7"><i>7</i><span>工具接給它看</span></a></th><td>問它「你當時少知道什麼」，接上最常出現的那個工具</td><td data-label="誰能用">能用 Claude Code 就能用</td></tr>
<tr class="fx-blue"><th scope="row"><a href="#tip-8"><i>8</i><span>原則寫成文件</span></a></th><td>讓它訪問你十題，寫成三份各一頁的文件</td><td data-label="誰能用">能用 Claude Code 就能用</td></tr>
<tr class="fx-brick"><th scope="row"><a href="#tip-9"><i>9</i><span>審查也交出去</span></a></th><td>送出去之前打 <code>/code-review medium</code></td><td data-label="誰能用">指令每個方案都能用；自動審每一筆 PR 限 Team、Enterprise，另外計費</td></tr>
<tr class="fx-brick"><th scope="row"><a href="#tip-10"><i>10</i><span>先量再改快</span></a></th><td>挑一件慢的事，先記下現在要幾秒</td><td data-label="誰能用">能用 Claude Code 就能用</td></tr>
<tr class="fx-violet"><th scope="row"><a href="#tip-11"><i>11</i><span>做成圖講給你聽</span></a></th><td>請它把你看不懂的那一塊做成一頁網頁</td><td data-label="誰能用">互動網頁：Pro、Max、Ultra、Team、Enterprise</td></tr>
<tr class="fx-violet"><th scope="row"><a href="#tip-12"><i>12</i><span>題目放大一級</span></a></th><td>找一題它以前做不到的，原封不動再丟一次</td><td data-label="誰能用">能用 Claude Code 就能用</td></tr>
</tbody>
</table>
<p class="b12-note">「誰能用」查自官方文件，2026 年 12 月 24 日。<a class="b12-cite" href="https://code.claude.com/docs/en/feature-availability">[51]</a><a class="b12-cite" href="https://code.claude.com/docs/en/claude-projects">[4]</a><a class="b12-cite" href="https://claude.dev/blog/claude-code-in-the-cloud/">[9]</a><a class="b12-cite" href="https://code.claude.com/docs/en/permission-modes">[11]</a><a class="b12-cite" href="https://code.claude.com/docs/en/code-review-local">[44]</a></p>
{:/nomarkdown}

## 額度有限，先做哪幾項？ {#budget}

貼文底下有讀者說得很直接：九成的人沒辦法照他這樣用，因為大家沒有無限的額度。[[52]](https://x.com/_adamcsi/status/2135828572161872262) 這個質疑成立。十二項裡有六項會讓好幾個 Claude 同時跑，或是一直跑下去。我照「會不會多花」分成三堆，這是我的判斷，不是官方數字。

{::nomarkdown}
<div class="b12-cost">
<section class="is-low"><h3><i class="bi bi-circle-fill" aria-hidden="true"></i>幾乎不多花</h3>
<ul><li><b>3 自動模式</b>檢查在 Anthropic 的伺服器上做的話，這部分用量不算你的<a class="b12-cite" href="https://code.claude.com/docs/en/auto-mode-classifier-billing">[53]</a></li><li><b>6 講清楚要什麼</b>提示詞反而變短</li><li><b>8 原則寫成文件</b>多讀幾頁，換來少重做</li></ul></section>
<section class="is-mid"><h3><i class="bi bi-circle-fill" aria-hidden="true"></i><i class="bi bi-circle-fill" aria-hidden="true"></i>多花一點</h3>
<ul><li><b>4 自己驗收</b>多跑幾輪，換來少重做</li><li><b>7 接工具</b>要查的地方變多</li><li><b>11 做成圖</b>等於多做一頁網頁</li></ul></section>
<section class="is-high"><h3><i class="bi bi-circle-fill" aria-hidden="true"></i><i class="bi bi-circle-fill" aria-hidden="true"></i><i class="bi bi-circle-fill" aria-hidden="true"></i>明顯多花</h3>
<ul><li><b>1 專案、2 雲端</b>好幾個同時跑</li><li><b>5 定期任務</b>每週都在跑</li><li><b>9 自動審查</b>每一筆改動都審</li><li><b>10 先量再改</b>反覆量、反覆改</li><li><b>12 放大題目</b>題目大，跑得也久</li></ul></section>
</div>
{:/nomarkdown}

順序上，我會先做第 4 項，接著是第 3 項配上自己的 deny 規則，再來是 8 和 6，這四項花的額度不多。7 和 11 碰到了再做：它判斷錯，就補接工具；你看不懂，就叫它畫圖。前面穩了，挑一件小事試第 2 項；雲端用順手，才輪到 5、1、9。第 10 和 12 項，等手上有題目再說。

## 如果是我，頭兩週這樣開始 {#start}

{::nomarkdown}
<ol class="b12-days">
<li class="fx-green"><i aria-hidden="true">一</i><b>星期一：<a href="#tip-4">第 4 項，讓它自己驗收</a></b><span>請 Claude 把程式跑起來走一遍，寫成 verify。跑不起來，這就是第一件要修的事。</span></li>
<li class="fx-gold"><i aria-hidden="true">二</i><b>星期二：<a href="#tip-3">第 3 項，少按幾次同意</a></b><span>想出三個收不回來的動作，放進 deny 規則。</span></li>
<li class="fx-blue"><i aria-hidden="true">三</i><b>星期三：<a href="#tip-8">第 8 項，原則寫成文件</a></b><span>花半小時讓 Claude 訪問你，留下三份各一頁的原則。</span></li>
<li class="fx-blue"><i aria-hidden="true">四</i><b>星期四：<a href="#tip-6">第 6 項，講清楚要什麼</a></b><span>把最長的那段提示詞改成四句，看結果有沒有變差。</span></li>
<li class="fx-violet"><i aria-hidden="true">五</i><b>星期五：<a href="#tip-11">第 11 項，做成圖講給你聽</a></b><span>這週它改過、你卻看不懂的那一塊，請它做成一頁網頁。</span></li>
<li class="fx-gold"><i aria-hidden="true">下</i><b>第二週：<a href="#tip-2">第 2 項，送一件上雲端</a></b><span>挑一件有測試的小事，送上去之後把筆電闔上。順了，再用第 5 項排一件每週的雜事，寫明結果會出現在哪裡。</span></li>
<li class="b12-ink"><i aria-hidden="true">看</i><b>再來：先看結果</b><span>打開它回報的結果看一眼，再決定要不要加第二件。</span></li>
</ol>
{:/nomarkdown}

Boris 在最後一則反過來問大家：

{::nomarkdown}
{% include boris-12/x-post.html post=site.data.boris_12_posts.p13 %}
{:/nomarkdown}

留言裡有位 PM 說，這份清單有一半是在訂目標、把原則放進程式庫、講好怎麼驗收；用 AI 代理寫程式，越來越像在帶一個團隊。[[54]](https://x.com/musingit/status/2135829578580971806) Boris 只回了一個字：「Agree」，同意。[[55]](https://x.com/bcherny/status/2135850990083690692)

帶過人的話，這十二項應該很眼熟：講清楚目標、給足背景、寫下標準、分級核准、交件前先自己檢查。以前帶人的功夫，大部分搬得過來。有一件事得重新習慣：這批同事沒聽懂的時候，不一定會告訴你。

## 參考資料

產品狀態、方案和版本號，查核日是 2026 年 12 月 24 日。標明「Anthropic」的實驗和成績，都是廠商自己公布的。

- **[1]** [Boris Cherny（X）：2026 年 1 月分享工作方式的貼文串](https://x.com/bcherny/status/2007179832300581177)
- **[2]** [Boris Cherny（X）：This is how I use Claude Code today，十二則貼文，2026-12-24](https://x.com/bcherny/status/2135821781680509089)
- **[3]** [Boris Cherny（X 留言）：Claude Code 各版本推出的先後](https://x.com/bcherny/status/2135824519210357199)
- **[4]** [Claude Code 文件：Let Claude coordinate ongoing work with Projects](https://code.claude.com/docs/en/claude-projects)
- **[5]** [Boris Cherny（X 留言）：一個專案該放多大](https://x.com/bcherny/status/2135825307089485913)
- **[6]** [Claude 文件：Work with Claude Tag](https://claude.com/docs/claude-tag/overview)
- **[7]** [@BSraavan（X 留言）：專案常停在半路等人](https://x.com/BSraavan/status/2135826956981878853)
- **[8]** [Boris Cherny（X 留言）：專案停在半路，聽起來像 bug](https://x.com/bcherny/status/2135850093844783411)
- **[9]** [Claude 部落格：Claude Code in the cloud: a field guide to cloud sessions（2026-10-06）](https://claude.dev/blog/claude-code-in-the-cloud/)
- **[10]** [Claude Code 文件：Configure cloud environments](https://code.claude.com/docs/en/cloud-environments)
- **[11]** [Claude Code 文件：Choose a permission mode](https://code.claude.com/docs/en/permission-modes)
- **[12]** [Claude：Auto mode is now the default in Claude Code（2026-08-07）](https://claude.com/resources/articles/auto-mode-default-in-claude-code)
- **[13]** [arXiv 2604.04978：Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode](https://arxiv.org/abs/2604.04978)
- **[14]** [Anthropic：How we built Claude Code auto mode: a safer way to skip permissions（2026-03-25）](https://www.anthropic.com/research/claude-code-auto-mode)
- **[15]** [Claude 部落格：Rethinking Claude Code best practices（2026-12-16）](https://claude.dev/blog/rethinking-claude-code-best-practices/)
- **[16]** [Claude Code 文件：Configure permissions](https://code.claude.com/docs/en/permissions)
- **[17]** [Claude Code 文件：Configure auto mode](https://code.claude.com/docs/en/auto-mode-config)
- **[18]** [Claude Code 文件：Tools reference](https://code.claude.com/docs/en/tools-reference)
- **[19]** [arXiv 2310.01798：Large Language Models Cannot Self-Correct Reasoning Yet（ICLR 2024）](https://arxiv.org/abs/2310.01798)
- **[20]** [arXiv 2304.05128：Teaching Large Language Models to Self-Debug](https://arxiv.org/abs/2304.05128)
- **[21]** [Claude 部落格：Lessons from building Claude Code: How we use skills（2026-06-03）](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)
- **[22]** [Claude Code 文件：Extend Claude with skills](https://code.claude.com/docs/en/skills)
- **[23]** [@diginutt（X 留言）：Claude 拿罐頭回應充數](https://x.com/diginutt/status/2135838046335672505)
- **[24]** [Boris Cherny（X 留言）：Claude 抄捷徑時怎麼辦](https://x.com/bcherny/status/2135848839303327922)
- **[25]** [Claude 部落格：How the Claude Code team thinks about verification（2026-11-16）](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)
- **[26]** [Boris Cherny（X 留言）：做的和驗的不再另外分開](https://x.com/bcherny/status/2135829829660647748)
- **[27]** [Claude Code 文件：Test iOS apps in the simulator](https://code.claude.com/docs/en/desktop-ios-simulator)
- **[28]** [Boris Cherny（X 留言）：iOS 模擬器在雲端也能用](https://x.com/bcherny/status/2135850471609061527)
- **[29]** [Claude Code 文件：Automate work with scheduled tasks](https://code.claude.com/docs/en/routines)
- **[30]** [@yonyoniz（X 留言）：每日任務七週沒存到東西，仍回報成功](https://x.com/yonyoniz/status/2135843720872480871)
- **[31]** [Claude 部落格：Building effective agent automations（2026-10-08）](https://claude.dev/blog/building-effective-agent-automations/)
- **[32]** [Claude 部落格：Unhobbling agent harnesses（2026-12-08）](https://claude.dev/blog/unhobbling-agent-harnesses/)
- **[33]** [Boris Cherny（X 留言）：子代理做超過要求時怎麼辦](https://x.com/bcherny/status/2135825818710692151)
- **[34]** [Claude 部落格：The new rules of context engineering for Claude 5 generation models（2026-07-24）](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/)
- **[35]** [Claude Code 文件：Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)
- **[36]** [Simon Willison：The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **[37]** [Boris Cherny（X 留言）：無關內容太多時，用 /context 或 /doctor 檢查](https://x.com/bcherny/status/2135871594065186865)
- **[38]** [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/)
- **[39]** [Claude Code 文件：Catch security issues as Claude writes code](https://code.claude.com/docs/en/security-guidance)
- **[40]** [Claude 部落格：How the Claude Code team does code review（2026-10-15）](https://claude.dev/blog/solving-code-review-at-anthropic/)
- **[41]** [Claude 部落格：Our PRs doubled every 45 days. Here's how code review kept up.（2026-12-08）](https://claude.dev/blog/our-prs-doubled-every-45-days/)
- **[42]** [Boris Cherny（X 留言）：還會不會每份改動都自己讀](https://x.com/bcherny/status/2135822604095406529)
- **[43]** [Claude Code 文件：Claude Ship](https://code.claude.com/docs/en/claude-ship)
- **[44]** [Claude Code 文件：Review locally with /code-review](https://code.claude.com/docs/en/code-review-local)
- **[45]** [Claude 部落格：How we made claude.ai 3x faster in two weeks（2026-09-23）](https://claude.dev/blog/how-we-made-claude-ai-faster/)
- **[46]** [Claude 部落格：Getting the most out of Opus 5.6（2026-12-21）](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/)
- **[47]** [Claude 部落格：Using Claude Code: The unreasonable effectiveness of HTML（2026-05-20）](https://claude.dev/blog/using-claude-code-the-unreasonable-effectiveness-of-html/)
- **[48]** [Claude Code 文件：Share session output as artifacts](https://code.claude.com/docs/en/artifacts)
- **[49]** [@RoyDelfino（X 留言）：困難問題上的失敗經驗](https://x.com/RoyDelfino/status/2135847436811977059)
- **[50]** [Claude Code 文件：Keep Claude working toward a goal](https://code.claude.com/docs/en/goal)
- **[51]** [Claude Code 文件：Feature availability](https://code.claude.com/docs/en/feature-availability)
- **[52]** [@_adamcsi（X 留言）：大多數人沒有無限額度](https://x.com/_adamcsi/status/2135828572161872262)
- **[53]** [Claude Code 文件：Auto mode classifier request charges](https://code.claude.com/docs/en/auto-mode-classifier-billing)
- **[54]** [@musingit（X 留言）：用 AI 代理寫程式，越來越像帶團隊](https://x.com/musingit/status/2135829578580971806)
- **[55]** [Boris Cherny（X 留言）：Agree](https://x.com/bcherny/status/2135850990083690692)
