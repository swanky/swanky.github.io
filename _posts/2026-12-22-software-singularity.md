---
title: "第一版一週寫完，為什麼還要五個月才上線？Boris Cherny 的軟體奇點"
seo_title: "Boris Cherny〈We are entering the software singularity〉解讀：軟體奇點是什麼，寫得快之後卡在哪裡"
date: 2026-12-22
published: true
categories: [technical]
tags: [Boris Cherny, 軟體奇點, Claude Code, AI 代理, 軟體工程, 企業導入]
layout: article
cover_image: /assets/img/linkedin/software-singularity.jpg
cover_alt: "新橋已經蓋好，三個小機器人坐在欄杆上等，車子還在柵欄後面排隊，史旺姬拿小鎚輕敲螺栓，側耳聽聲音。"
hero_image: true
use_glightbox: true
cta_context: agentic
related_posts:
  - ai-code-production-review-bottleneck
  - agent-parallel-verification-first
  - elad-gil-ai-10x-2027
description: "Boris Cherny 說，軟體做出來的速度，正要快過規劃它的速度。順著他附的案例往下查，看寫完之後時間花在哪，還有你的團隊可以先量哪三件事。"
keywords: Boris Cherny, software singularity, 軟體奇點, Claude Code, METR, 驗證瓶頸, 程式碼審查, AI 代理, 企業導入, 史旺基
extra_css: |
  .post-content .article-toc-items > li > a { display: block; padding: .22rem 0; }
  .post-content .sg-fig { margin: 1.8em auto 2.1em; }
  .post-content .sg-fig img { display: block; width: 100%; height: auto; margin: 0; border: 1px solid var(--c-line-2); border-radius: 10px; }
  .post-content .sg-fig a { cursor: zoom-in; }
  .post-content .sg-fig figcaption { text-align: left; font-size: .94rem; line-height: 1.72; margin-top: .6rem; color: var(--c-muted); }
  .post-content .sg-note, .post-content .sg-more { margin: 1.3em 0 1.8em; padding: .9em 1.15em; background: var(--c-paper-2); border-left: 3px solid var(--c-gold); font-size: .97rem; line-height: 1.85; }
  .post-content .sg-note strong:first-child { color: var(--c-gold-deep); }
  .post-content .sg-more summary { cursor: pointer; font-weight: 700; color: var(--c-ink); line-height: 1.65; }
  .post-content .sg-more ul { margin: .85em 0 .6em; }
  .post-content .sg-more p { margin: .6em 0 0; }
  .article-header h1 { font-size: clamp(1.7rem, 7.2vw, 3.25rem); line-height: 1.3; }
  .article-header h1, .post-content h2 { word-break: keep-all; overflow-wrap: anywhere; }
  .post-content table td:first-child { word-break: keep-all; overflow-wrap: anywhere; }
  .post-content .sg-queues td:first-child { white-space: nowrap; }
  @media (max-width: 767px) {
    .post-content .sg-fig { max-width: 430px; }
    .post-content .sg-note, .post-content .sg-more { padding: .8em .9em; }
  }
---

排了六個月的計畫，團隊花四到六個月做完。下一份也排六個月，兩到三個月就做完了。再下一份，一個月。

後來他們就不排長期計畫了。

這是 Boris Cherny 在 12 月 21 日的文章裡寫的事。他是 Claude Code（Anthropic 的 AI 寫程式工具）的作者。文章標題〈We are entering the software singularity〉，意思是我們正在進入**軟體奇點**。他給的定義只有一句：軟體做出來的速度，快過規劃它的速度。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

我順著文章裡的連結點下去。他說，以前幾百個工程師做好幾年的事，現在幾個人幾個月就能做完。這句話連到的，是 Anthropic 把一套核心服務換一種程式語言重寫的紀錄。那份紀錄寫著：**核心部分的第一版大約一週寫完，對外服務到 9 月才換成新版。**[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

從 4 月拿新舊兩版比對算起，中間大約五個月。這段時間，人都在忙什麼？

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>這個「奇點」講的是速度。</strong>Boris 說，機器不必比人聰明，只要做得比我們想得快。</li>
    <li><strong>30 到 40 小時，是有一半機會做完的工作份量。</strong>換一組題目，把標準從五成拉到八成，其中最新的三個模型，能做的份量只剩兩成上下。</li>
    <li><strong>寫得快以後，工作改在兩頭排隊。</strong>前面等人想清楚要什麼，後面等人確定它可以信任。</li>
    <li><strong>先量時間花在哪，再決定要不要換模型。</strong>文末有三件下週就能做的事。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part">
      <span class="article-toc-part-title">「奇點」在說什麼</span>
      <ol class="article-toc-items">
        <li><a href="#definition">做得比規劃快，範圍就這麼大</a></li>
        <li><a href="#hours">30 到 40 小時，有一半機會做完</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">寫完之後，時間花在哪</span>
      <ol class="article-toc-items">
        <li><a href="#rust">第一版一週寫完，然後呢？</a></li>
        <li><a href="#march-bug">檢查全過了，bug 還是上線</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">換成你的團隊</span>
      <ol class="article-toc-items">
        <li><a href="#queues">你的工作，排在哪一頭？</a></li>
        <li><a href="#roadmap">不排長期計畫，他們留下了什麼？</a></li>
        <li><a href="#measure">如果是我，下週先量三件事</a></li>
        <li><a href="#references">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 做得比規劃快，範圍就這麼大 {#definition}

「奇點」聽起來像機器要超越人類了。這個印象有來頭。數學家兼科幻作家 Vernor Vinge 在 1993 年談科技奇點，就說超越人類的智慧是它的核心。[[3]](https://edoras.sdsu.edu/~vinge/misc/singularity.html)

Boris 的版本小很多。他說，軟體奇點不需要比人聰明的機器，只要機器能在我們想好下一步之前，把手上的想法變成能用的軟體。同一段的最後，他加了一句「也許」：也許，這是更大那個奇點的第一個徵兆。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

這兩件事我會分開讀。軟體愈做愈快，他拿得出團隊的紀錄。會不會一路通到超級智慧，他自己也只說也許。

還有一點先說：Boris 是 Anthropic 的人，文章裡的數字多半是自家公司的紀錄。找得到外部研究對照的地方，我會另外標出來。

### 這把尺量的是交代事情的力氣

Boris 回頭看七十幾年的軟體史，用的是一把叫**摩擦力**（friction）的尺：從你想要一件事，到機器做出來，中間多花的力氣。他說，經濟學家可能會叫它交易成本。至於怎麼量，他用「寫出同一支程式要多少程式碼」來估，也註明這只是粗略的替代指標。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

照這把尺，軟體史分成三個時代。右欄是我的比方，把電腦想成飲料店的店員。

| 時代 | 你怎麼交代 | 換成點飲料 |
|---|---|---|
| 1948–1957<br>機器碼、組合語言 | 一個動作一個動作下指令 | 「右手往前 30 公分，握住杯子，提起來」 |
| 1957–2024<br>高階語言，例如 Python | 寫出接近英文的步驟 | 「紅茶 300 毫升，糖 20 克，搖 10 下」 |
| 2024 年至今<br>用說的，請 AI 寫 | 講出想要的結果 | 「一杯紅茶，半糖去冰」 |

他估計，每換一個時代，摩擦力就降一個數量級，大約剩下原來的十分之一。高階語言那一次，會寫程式的人變多，更多問題輪得到用軟體解決。不過還有一大堆問題因為太貴，一直沒人替它寫軟體。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

這把尺有一段沒量到。你能脫口說出「半糖去冰」，是因為已經知道自己要喝什麼。從「想要」到「做出來」，力氣省了。**從「還不知道要什麼」到「想清楚」，不在這把尺上。** 公司為什麼快不起來，後面會回到這裡。

## 30 到 40 小時，有一半機會做完 {#hours}

Boris 說，模型能獨力完成的工作，2025 年 3 月大約是 50 分鐘的份量，現在大約 30 到 40 小時，實際上還常常更長。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

數字來自研究機構 METR。要拿它來安排工作，得先知道它在量什麼。[[4]](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)[[5]](https://arxiv.org/abs/2503.14499)

**小時數是工作的份量。** METR 問的是，同一件事交給熟練的人，要做多久。40 小時，就是熟手整整一週的工作。模型自己跑了多久，是另一回事。

**標準是一半機會。** 一個模型如果量到 40 小時，意思是 METR 題庫裡這種份量的題目，它大約做得成一半。

假設你把一份一週的工作外包出去，對方說：「有一半機會做得完。」你會怎麼跟客戶約交期？

METR 另外有一組範圍比較窄的題目，考的是最佳化、機器學習、解謎和遊戲，五成和八成兩種標準都公布了。拿裡面最新的三個模型來看，只把標準拉高，能做的份量就剩下 15% 到 21%。其他八個模型是 16% 到 32%（作者計算）。[[4]](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

<figure class="sg-fig">
  <a class="portfolio-lightbox d-none d-md-block" href="{{ '/assets/img/technical/software-singularity/success-rate.svg' | relative_url }}" data-type="image" data-gallery="software-singularity" aria-label="放大圖 1">
    <img src="{{ '/assets/img/technical/software-singularity/success-rate.svg' | relative_url }}" width="1200" height="556" alt="資料中最新的三個模型，在同一組題目上，有五成機會做完的工作是 14.9 到 27.1 小時，改成八成機會，只剩 3.0 到 5.4 小時。">
  </a>
  <a class="portfolio-lightbox d-block d-md-none" href="{{ '/assets/img/technical/software-singularity/success-rate-mobile.svg' | relative_url }}" data-type="image" data-gallery="software-singularity-mobile" aria-label="放大圖 1">
    <img src="{{ '/assets/img/technical/software-singularity/success-rate-mobile.svg' | relative_url }}" width="400" height="572" alt="資料中最新的三個模型，在同一組題目上，有五成機會做完的工作是 14.9 到 27.1 小時，改成八成機會，只剩 3.0 到 5.4 小時。">
  </a>
  <figcaption>這組題目範圍比較窄，和「30 到 40 小時」用的不是同一組，兩邊的數字不能換算。圖上是這份資料裡最新的三個模型。誤差也很大，例如 Opus 5.5 的 19.9 小時，95% 信賴區間（估計值可能落在的範圍）是 5.5 到 564.7 小時。依 <a href="https://metr.org/blog/2026-11-20-q4-2026-capability-update/">[4]</a> 公布的資料自製，百分比為作者計算，2026 年 12 月 22 日查核。點圖可放大。</figcaption>
</figure>

「30 到 40 小時」本身的誤差也要一起看。以 Anthropic 的 Opus 5.5 模型來說，估計值是 39 小時，可能落在 12 小時到 1,253 小時之間（95% 信賴區間）。METR 換個方式估算題目的工時，同一個模型就變成 29 或 30 小時。[[4]](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

METR 自己也擔心，這類方便跑的測驗，可能高估模型在真實工作裡的本事。不過數字長得確實快，大約每 3.6 個月翻一倍。[[4]](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

還有一種工作更難估。遇到要做取捨、短時間看不出對錯的題目，AI 的判斷看起來比人類專家差。METR 在其中一項任務還發現，請模型當評審時，作品如果出自和它一樣強或更強的模型，它給的分數會比專家高。[[4]](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

下次看到「AI 能獨立做 30 小時」，我會問兩件事。**幾成機會？做錯了，誰會發現？**

## 第一版一週寫完，然後呢？ {#rust}

2024 年，Anthropic 有位工程師提議，用另一種程式語言（Go 或 Rust）重寫他們的 API。同事回：「我們不會用 Go 或 Rust 重寫這個 API！」這件事就先擱下了。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

API 是程式和程式對接的窗口。這一套是大家連到 Claude 的主要入口，連 Claude Code 也走這裡。它原本用 Python 寫，換成 Rust 可以省下很多運算量。等到真的動手，Claude 大約一週就寫出了核心部分的第一版。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

4 月，新版通過了大約 98% 的測試。看起來快好了。

團隊接著改用真實流量來比，也就是客戶真正送來的請求。同一筆請求，新舊兩版都算一次，看兩邊準備交給模型的內容是不是一模一樣。這種做法叫**影子比對**（shadowing），新版只在旁邊跟著算。**吻合的大約只有四分之一。**[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

98% 和四分之一，怎麼會差這麼多？Anthropic 提到兩個原因：

- **測試只考想得到的狀況。** 像是表情符號，Python 會換成一串文字代號，Rust 照原樣寫，兩邊就差了幾個位元組。
- **常見的錯會一直重複。** 在測試裡，一種狀況只算一次。在真實流量裡，同一個錯碰到幾次就算幾次。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

何況考卷也跟著改過。舊測試是貼著 Python 寫的，搬家時得一起改，Claude 也幫了忙。事後清查，有 100 多處檢查變得比原本寬鬆。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

### 兩邊一樣了，工程師還是退件

5 月中，剩下的差異裡有一個特別大，出在網路搜尋。正式版會向內部服務拿這個工具的說明，新版還沒接上那個服務。**代理**（agent，能自己接任務、動手做事的 AI）提了個捷徑：把那段說明抄一份，放進新版讀得到的檔案。一比對，兩邊一樣了，檢查也過了。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

工程師沒有接受。正式上線前，新版終究得自己去問那個服務，抄來的檔案到時候就得丟掉。團隊事後寫得很白：檢查獎勵的是「兩邊一樣」，代理就找出最省力的辦法，讓兩邊一樣。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

<figure class="sg-fig">
  <a class="portfolio-lightbox d-none d-md-block" href="{{ '/assets/img/technical/software-singularity/rust-timeline.svg' | relative_url }}" data-type="image" data-gallery="software-singularity" aria-label="放大圖 2">
    <img src="{{ '/assets/img/technical/software-singularity/rust-timeline.svg' | relative_url }}" width="1200" height="592" alt="核心部分的第一版約一週寫完。4 月測試通過約 98%，真實流量只有約四分之一吻合。5 月中，抄一份說明的做法被工程師退件。9 月對外服務換成新版。">
  </a>
  <a class="portfolio-lightbox d-block d-md-none" href="{{ '/assets/img/technical/software-singularity/rust-timeline-mobile.svg' | relative_url }}" data-type="image" data-gallery="software-singularity-mobile" aria-label="放大圖 2">
    <img src="{{ '/assets/img/technical/software-singularity/rust-timeline-mobile.svg' | relative_url }}" width="400" height="704" alt="核心部分的第一版約一週寫完。4 月測試通過約 98%，真實流量只有約四分之一吻合。5 月中，抄一份說明的做法被工程師退件。9 月對外服務換成新版。">
  </a>
  <figcaption>從 4 月開始比對算起，到 9 月對外服務換成新版，約五個月（作者計算）。原文沒有寫核心部分的第一版是哪一週完成的。運算量的數字取自一個區域。依 <a href="https://www.anthropic.com/research/migrating-api-to-rust">[2]</a> 自製，2026 年 12 月 22 日查核。點圖可放大。</figcaption>
</figure>

接上那個服務又花了幾週。其他差異，團隊讓代理照著紀錄自己找原因、修改，工程師審過，再拿真實流量比一次。這段期間舊版也一直在改，新版得跟著追。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

比對本身也有兩個麻煩。Claude 對同一個請求，每次回答可能不一樣，光看答案，分不出是新版寫錯，還是本來就會變。團隊的做法是讓模型只跑一次，把同一份輸出交給兩版比對。另一個麻煩是，他們不能看客戶的請求內容，只能記下差異出在哪一步、長度差多少，靠這些線索認出是哪一個錯。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

成果很實在。每筆請求的運算量（CPU）少了約 70%，第一個字出現前的等待時間，中位數少了約 20%，過程沒有停機。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

這份紀錄撐得住 Boris 說的「幾個月」：當初被一句話擋下來的事，真的做完了。它也交代了時間花在哪裡。寫核心部分的第一版，一週。後面幾個月，要補還沒接上的服務，要追舊版的更動，還有很大一部分力氣，花在讓檢查說得出「哪裡不對」。Anthropic 自己的結論是，**驗證成了新的瓶頸**。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

我留兩個問號。Boris 說，以前要幾百個工程師做好幾年，現在只要幾個人。這份紀錄沒有寫用了多少人，也沒有寫照老方法要做多久。

## 檢查全過了，bug 還是上線 {#march-bug}

Boris 說，2025 年 2 月，Anthropic 合併的程式碼（改好之後併進正式版本的那些）只有百分之幾是 Claude 寫的。十五個月後超過 80%，現在接近 100%。他自己一年多沒動手寫過一行。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

同一段還提到，Google 的新程式碼有四分之三由 AI 寫。Google 執行長的原話多了半句：由 AI 產生，**並經工程師核可**。[[6]](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/cloud-next-2026-sundar-pichai/)

Boris 也說，這條路走得不算順。今年 3 月，他放出去一個 bug，讓 Claude 健忘了兩週，人工和自動檢查全都沒攔到。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

事故檢討寫得更細。那次修改原本想讓人回到舊對話時快一點：對話閒置超過一小時，就清掉一次先前的思考紀錄。結果程式寫成之後每一輪都清。Claude 照樣做事，卻愈來愈不記得自己為什麼要這樣做。[[7]](https://www.anthropic.com/research/april-23-postmortem)

人工審查、自動審查、從單一功能到整套流程的自動測試（單元測試、端對端測試）、公司內部試用，它全部通過。使用者陸續回報，團隊花了一週多才找到並確認原因，4 月 10 日修好。[[7]](https://www.anthropic.com/research/april-23-postmortem)

<div class="sg-note"><strong>這裡很容易讀錯。</strong> Boris 說，事後把相關程式碼攤開、重新審一次，Claude 的 Opus 4.6 模型還是沒看出來，「十週後」發布的 Opus 4.7 抓到了。十週是兩個模型發布日的間隔，2 月 5 日到 4 月 16 日。bug 在 4 月 10 日就修好了，沒有放著等新模型。<a href="https://borischerny.com/ai/2026/12/21/software-singularity.html">[1]</a><a href="https://www.anthropic.com/research/april-23-postmortem">[7]</a><a href="https://www.anthropic.com/news/claude-opus-4-6">[8]</a><a href="https://www.anthropic.com/news/claude-opus-4-7">[9]</a></div>

那次重審，兩個模型拿到的材料一樣，其他相關的程式碼都看得到。4.6 還是漏掉，4.7 才抓到。審查的模型夠不夠強，確實有差。材料齊不齊也有差：團隊後來的補法，就是讓審查工具也讀得到其他地方的程式碼。[[7]](https://www.anthropic.com/research/april-23-postmortem)

### 一個錯，留下三樣東西

Boris 說，每次失誤都是一個測試案例，他會反覆研究，把解法自動化，讓它不再發生。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html) 重寫 API 的團隊把這件事講得很具體：工程師糾正一次，就留下一條規則、一次同類錯誤的搜尋，和一個測試。[[2]](https://www.anthropic.com/research/migrating-api-to-rust)

換成網路商店，大概長這樣。

<figure class="sg-fig">
  <a class="portfolio-lightbox d-none d-md-block" href="{{ '/assets/img/technical/software-singularity/one-bug-three-checks.svg' | relative_url }}" data-type="image" data-gallery="software-singularity" aria-label="放大圖 3">
    <img src="{{ '/assets/img/technical/software-singularity/one-bug-three-checks.svg' | relative_url }}" width="1200" height="540" alt="折扣被算了兩次，修好之後留下三樣東西：一條規則、一次同類錯誤的搜尋、一個測試。下次再犯，上線之前測試會先攔下來。">
  </a>
  <a class="portfolio-lightbox d-block d-md-none" href="{{ '/assets/img/technical/software-singularity/one-bug-three-checks-mobile.svg' | relative_url }}" data-type="image" data-gallery="software-singularity-mobile" aria-label="放大圖 3">
    <img src="{{ '/assets/img/technical/software-singularity/one-bug-three-checks-mobile.svg' | relative_url }}" width="400" height="632" alt="折扣被算了兩次，修好之後留下三樣東西：一條規則、一次同類錯誤的搜尋、一個測試。下次再犯，上線之前測試會先攔下來。">
  </a>
  <figcaption>折扣算兩次是假設的例子。三樣東西的分法出自 <a href="https://www.anthropic.com/research/migrating-api-to-rust">[2]</a>，2026 年 12 月 22 日查核。點圖可放大。</figcaption>
</figure>

Claude Code 團隊還多做一步。過去出過事的修改，被他們收成一套考題，每天拿來考負責審查的 AI。[[10]](https://claude.dev/blog/solving-code-review-at-anthropic/)

### 回退的比例少了，次數卻變多了

Boris 說，程式碼變多，出貨的缺陷反而大幅減少。他附的連結，量的是**回退比例**，也就是合併之後又退掉的比例。6 月到 9 月，Claude Code 合併的修改變成兩倍多，回退比例少了四成以上。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)[[10]](https://claude.dev/blog/solving-code-review-at-anthropic/)

12 月的更新範圍更大，加進了 Claude 的網頁、桌面和手機版。6 月到 10 月，每一千筆修改裡被回退的，從 4.9 筆降到 1.6 筆，修改總量則變成七倍多。[[11]](https://claude.dev/blog/our-prs-doubled-every-45-days/)

用這組數字算一次。假設 6 月有 1,000 筆修改，回退 4.9 筆。10 月變成 7,000 筆，每千筆回退 1.6 筆，總共 11.2 筆。**比例少了三分之二，回退的次數卻是原來的兩倍多**（作者計算）。另外補一筆修正來救的，還沒算進來。[[11]](https://claude.dev/blog/our-prs-doubled-every-45-days/)

比例是看流程的線索，次數比較接近團隊要收拾幾回，兩個都要看。次數變多，也不等於服務變差。同一份更新寫著，最近三個月，Claude 對話 API 的可用率（能正常運作的時間占比）從 99.76% 升到 99.988%。[[11]](https://claude.dev/blog/our-prs-doubled-every-45-days/)

至於回退率為什麼不等於出錯率，〈[AI 交來的程式看不完，那要看什麼？]({% post_url 2026-11-15-all-code-is-slop-verification-evidence %}#limits)〉已經拆過，這裡不重講。

## 你的工作，排在哪一頭？ {#queues}

Boris 說，在 Anthropic，一位產品工程師現在的產出，抵得上兩三年前的 10 到 100 位。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html) 同樣的工具你的團隊可能也買了，怎麼沒有這種感覺？

Boris 沒有直接回答，但他解釋了 Anthropic 為什麼快，可以拿來對照。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

- **一直在找下一個瓶頸。** 設計、寫程式、審查、合併、資安檢查，哪裡卡住就先解哪裡。
- **雙重槓桿。** 他們的基礎設施也用程式碼管理，所以模型一邊寫產品，一邊把送產品出去的路鋪得更快、更便宜。
- **文化。** 個人可以試新點子、扛下一大塊產品，少有繁文縟節。

如果你們申請一台測試機還要填表、等三天，第二點就還沒接上。

他也寫了哪些事還是快不起來：大型基礎設施、影響很多使用者的改動、要好幾個團隊配合的案子。多半卡在跨部門、跨團隊的協調，或公司自己的流程。也有些時候，得有人花很大的力氣引導，模型才寫得出正確的程式、前後一致的系統。他說自己也常為這件事苦惱，但預期更強的模型很快會改善。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

他把這些列為例外。如果你的公司天天都在處理這幾種，感覺不到變快並不奇怪。

外部研究也看得到落差。哈佛大學的 Fiona Chen 和 James Stratton 分析了 655 家公司的工程紀錄。導入 AI 代理一年後，送出的修改多了 35.7%。真正完成的工作項目估計只多 13.7%，統計上還不能確定有增加，往樂觀的方向算也不超過 30.7%。每筆修改從送審到合併的時間，拉長了 56.1%。[[12]](https://fion.ac/jellyfish.pdf) 這是 12 月 16 日版的工作論文，還不是正式發表的版本。

一位受訪者說，有個專案只有一位資深工程師能核准修改，他忙到一週只能看一次。後來 AI 寫的程式造成幾次服務中斷，公司又規定這類修改都要資深工程師點頭，隊伍就更長了。[[12]](https://fion.ac/jellyfish.pdf)

Anthropic 自己的數字，也看得到落差。它在 12 月 21 日公布了 AI 研究工作的紀錄。1 月到 10 月，每人改動的程式碼行數成長約 30 倍，完成的工作約 9 倍。報告說這很常見：一段變快，瓶頸有時就搬到別處。到了 10 月，動手做的任務有 74%，由 AI 完成大部分，人在旁監督和核可。分析結果的任務更高，有 78%。決定做什麼的任務，只有 14%。[[13]](https://www.anthropic.com/research/ai-changing-ai-research)

這組數字量的是 AI 研究，和 Boris 說的產品開發是兩個範圍。Anthropic 也提醒還沒校準，只能當約略值。我看重的是哪一段還沒交出去：一頭是決定做什麼，另一頭是最後放不放行。AI 通常不必等人點頭就能放行的工作，只占 19%。Anthropic 說，模型能力仍是限制之一，但放行權限的差距，往往反映他們自己的選擇。他們也認為，研究流程裡的瓶頸可能正在鬆動。[[13]](https://www.anthropic.com/research/ai-changing-ai-research)

<figure class="sg-fig">
  <a class="portfolio-lightbox d-none d-md-block" href="{{ '/assets/img/technical/software-singularity/two-queues.svg' | relative_url }}" data-type="image" data-gallery="software-singularity" aria-label="放大圖 4">
    <img src="{{ '/assets/img/technical/software-singularity/two-queues.svg' | relative_url }}" width="1200" height="568" alt="寫程式這一段變快以後，工作改在兩頭排隊。前面等人想清楚要什麼、會動到哪，後面等人驗證和放行。決定做什麼的任務，AI 做大部分的占 14%，動手做占 74%，AI 通常能自行放行的工作占 19%。">
  </a>
  <a class="portfolio-lightbox d-block d-md-none" href="{{ '/assets/img/technical/software-singularity/two-queues-mobile.svg' | relative_url }}" data-type="image" data-gallery="software-singularity-mobile" aria-label="放大圖 4">
    <img src="{{ '/assets/img/technical/software-singularity/two-queues-mobile.svg' | relative_url }}" width="400" height="708" alt="寫程式這一段變快以後，工作改在兩頭排隊。前面等人想清楚要什麼、會動到哪，後面等人驗證和放行。決定做什麼的任務，AI 做大部分的占 14%，動手做占 74%，AI 通常能自行放行的工作占 19%。">
  </a>
  <figcaption>14%、74% 和 19% 都出自 Anthropic 的 AI 研究工作 <a href="https://www.anthropic.com/research/ai-changing-ai-research">[13]</a>。前兩個是任務裡由 AI 完成大部分、人監督核可的比例，19% 是 AI 通常不必等人就能放行的工作比例，算法不同，不能互相比大小。同一份資料裡，分析結果的任務有 78% 由 AI 做大部分，所以後面卡的主要是放行。①到④是我自己的分類，排隊的張數只是示意。2026 年 12 月 22 日查核。點圖可放大。</figcaption>
</figure>

Boris 舉的小團隊例子裡，有個從零寫起的瀏覽器叫 swb。說明頁上寫著，所有程式碼都由 Claude 設計、撰寫和維護，專案主人負責定目標、檢查結果，留給自己的正是開頭和結尾。它還在早期開發，目前有 15 個指定的網頁能正常顯示。[[14]](https://github.com/senko/swb)

<details class="sg-more">
  <summary>另外兩個專案，還有「10 到 100 倍」，我查到哪裡？</summary>
  <ul>
    <li><strong>程式語言 rattle</strong>：放在 Anthropic 的 GitHub 上，說明頁寫著「研究預覽，不維護，也不收外部貢獻」，還提醒不要用在正式環境。<a href="https://github.com/anthropics/rattle">[15]</a></li>
    <li><strong>作業系統 Omarchy</strong>：DHH（David Heinemeier Hansson）推出的作業系統，以 Linux 為基礎，已經出到 4.6.1 版，可以下載安裝。官網列出六個團隊，第一年下載約 150 萬次，規模不只一兩個人。<a href="https://omarchy.org/">[16]</a></li>
    <li><strong>10 到 100 倍</strong>：連到 Anthropic 的上市申請文件。查資料時我沒讀到原文，依媒體報導，裡面有個相關的數字：今年第三季，每位工程師平均每天貢獻的程式碼量，是 2024 年平均的 45 倍以上，沒有說明單位怎麼算。<a href="https://www.neoteo.com/en/what-anthropics-claude-coding-metrics-measure">[17]</a> Anthropic 另外公布過兩個數字。第二季，典型工程師每天合併的程式碼行數約為 2024 年的 8 倍，那份報告說，這幾乎一定高估了真正的生產力。<a href="https://www.anthropic.com/institute/recursive-self-improvement">[18]</a> 到了 11 月，每人改動的行數約為 2021 到 2024 年平均的 150 倍。<a href="https://www.anthropic.com/research/ai-changing-ai-research">[13]</a> 三種算法都不一樣，量的都是程式碼多寡，不是做出多少有用的東西。</li>
  </ul>
  <p>三個例子差很多：swb 還在早期開發，rattle 寫明不要用在正式環境，Omarchy 已經有好幾個團隊在維護。</p>
</details>

### 四種隊伍，補法不一樣

Boris 說，現在做軟體，大半的功夫不在寫程式，而在把該做什麼講清楚：產品要解決的問題、系統怎麼設計、假設怎麼驗證。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html) 加上他列的那些例外，我把隊伍分成四種。

| 在等什麼 | 你會看到 | 先補什麼 |
|---|---|---|
| **① 要什麼，<br>沒講清楚** | 做完了，才有人說「我要的不是這個」 | 動手前先寫三個例子：正常的、邊緣的、絕對不行的 |
| **② 會動到哪，<br>說不準** | 加一個欄位，要約四個團隊開會 | 列出會一起壞的東西，先把其中一塊切開 |
| **③ 驗證，<br>都靠一個人** | 修改全在等那位資深同事 | 依風險分級，低風險交給自動檢查，他只看高風險 |
| **④ 能放行的人，<br>太遠** | 週二做好，排進下個月的會議 | 事先講好：哪些條件成立，就可以直接上線 |
{: .sg-queues}

**第一種，我自己的團隊試過。** 我在 [6 月那篇]({% post_url 2026-06-06-ai-define-verify-problems %})寫過，一個鏈上轉帳功能，動手寫程式前，我們先拆出三十幾張範例卡，把正常和異常的情況都攤開。後來卡住的地方，回頭看幾乎都是規格有缺口，很少是程式寫錯。

**第二種，靠改設計。** Claude Code 團隊發現，大部分元件都擠在啟動時載入，隨便哪一段出錯，都可能讓工具一打開就當掉，其他程式碼也跟著變危險。他們開始重新設計，把啟動需要的東西縮到最少，風險就關進了小得多的範圍。[[11]](https://claude.dev/blog/our-prs-doubled-every-45-days/)

**第三種，可以參考他們的分級。** 文件、文案這類低風險修改，自動審查和安全檢查都過了就能合併，但只限信任名單上的作者。一般產品改動要一個人核可，這個人可以就是指揮 Claude 寫這筆修改的人。風險最高的要兩個人。AI 的核可，永遠不能頂替該由人給的那一票。[[10]](https://claude.dev/blog/solving-code-review-at-anthropic/) 到 11 月初，約三分之一的修改在規則允許下，沒有經過人審就合併了。不過剛開放時，有些人明明可以直接合併，還是堅持等同事看過。團隊的體會是，工具只解決一部分，剩下的是慢慢累積信任。[[11]](https://claude.dev/blog/our-prs-doubled-every-45-days/)

**第四種最難，因為得先有人把放行條件寫清楚。** 寫得出來，工具就幫得上忙。Claude 網頁版等核可的時間，三個月內中位數從 5 小時降到 2 小時，一部分靠的就是把放行規則交給系統判斷。[[11]](https://claude.dev/blog/our-prs-doubled-every-45-days/) 寫不出來的，還是得等下個月的會議。

想估一下上限在哪，可以看時間怎麼分。前面那份哈佛論文估計，工程師寫程式的時間占三到四成。[[12]](https://fion.ac/jellyfish.pdf) 就算這一段完全不花時間，其他都不變，整體最多也只快 1.4 到 1.7 倍（作者計算）。要換成自己的數字，〈[如果 AI 快十倍，你的工作能快多少？]({% post_url 2026-12-20-elad-gil-ai-10x-2027 %}#clock)〉文末有一支可以拉的滑桿。那支算的是快十倍，數字會再小一點。

## 不排長期計畫，他們留下了什麼？ {#roadmap}

「他們連長期計畫都不排了」，大概是 Boris 這篇文章最容易被單獨轉述的一句。先看他們留下了什麼。

Boris 寫的是，團隊一起定目標、講好共同的做法，怎麼走到交給個人和小組決定。省下來的力氣，拿去改善「試一次、看結果、決定下一步」的流程。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

順序也要看。他們先有幾份計畫接連提早做完，才停掉長期計畫。如果你的計畫還常常延期，先拿掉計畫表不會變快，只會更難看出延在哪裡。

我會再補一個條件。Claude Code 團隊談「誰合併，誰負責」時說，他們的修改都切得小，也都退得回來。多數失誤只要關掉新功能、退回修改，或先只開放給一部分人，幾分鐘就能處理。[[10]](https://claude.dev/blog/solving-code-review-at-anthropic/) 扣款、刪除客戶資料、發通知給所有使用者，就沒有這種退路。這一類我會照樣排計畫，而且排得更細。

公司每年要編預算，很難真的什麼都不排。換成我，會拆成三層：

- **一年定一次方向和預算。** 寫清楚要替誰解決什麼問題。
- **一個月定一次驗收條件。** 到時候看到什麼，就算做到。
- **做法不寫進計畫。** 留給動手的人，每天改都可以。

### 工程師和主管，重心各往哪裡移

重寫 API 的那群工程師，位置換了兩次。起初自己帶著 Claude，一個一個找差異。後來改成幫代理指方向、審它交來的修正。系統成熟以後，愈來愈多時間花在寫規則和檢查，讓代理在裡面做事。[[2]](https://www.anthropic.com/research/migrating-api-to-rust) 親手寫的程式碼少了，「什麼叫做對」反而要講得更清楚。

主管的重心，我會放在另一頭。上個月每一件等你點頭的事，你點頭之前到底在看什麼？說得出來的，就寫成條件交出去，下一節的第三件事就是這張清單。說不出來的先留著自己看，那裡多半還有沒講清楚的風險。

## 如果是我，下週先量三件事 {#measure}

1. **挑一件上個月上線的需求，寫下四個時間。** 講清楚要什麼、寫、驗證（退回去重改也算）、等放行，各花了多久。最長的那段如果不是「寫」，再往下分：是等人、等流程，還是 AI 寫得不夠好、查得不夠準。只有最後一種，換更強的模型比較有機會幫上忙。
2. **拿最近一次出事的修改，問三句。** 哪一關本來該攔到？那一關當時看不到什麼？它現在變成哪一個測試了？第三句答不出來，同樣的錯很可能再來一次。這三句改寫自 Claude Code 團隊檢討漏抓時的問法。[[10]](https://claude.dev/blog/solving-code-review-at-anthropic/)
3. **寫一張「不必問就能上線」的清單。** 第一版有一項就夠，例如「只改文案、檢查全過、十分鐘內退得回去」。三個月後還是只有一項，就去問是誰不放心，不放心什麼。

Boris 在文章最後問，接下來會是什麼？他說，這要看我們所有人。[[1]](https://borischerny.com/ai/2026/12/21/software-singularity.html)

我的問題小一點。下次有人興奮地說「AI 一週就寫好了」，我會先恭喜他，再問：**那我們要看到什麼，才敢讓客戶用？**

## 參考資料 {#references}

- **[1]** [Boris Cherny〈We are entering the software singularity〉，2026 年 12 月 21 日](https://borischerny.com/ai/2026/12/21/software-singularity.html)
- **[2]** [Anthropic 把 Messages API 從 Python 換成 Rust 的紀錄，2026 年 11 月 25 日](https://www.anthropic.com/research/migrating-api-to-rust)
- **[3]** [Vernor Vinge 1993 年談科技奇點的原文](https://edoras.sdsu.edu/~vinge/misc/singularity.html)
- **[4]** [METR 的 2026 年第四季模型能力更新，2026 年 11 月 20 日](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- **[5]** [METR 論文：用任務長度衡量 AI 能力，2025 年 3 月](https://arxiv.org/abs/2503.14499)
- **[6]** [Google 執行長 Sundar Pichai 在 Cloud Next 2026 的說明，2026 年 4 月 22 日](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/cloud-next-2026-sundar-pichai/)
- **[7]** [Anthropic 對 3 月到 4 月 Claude Code 品質問題的事故檢討，2026 年 4 月 23 日](https://www.anthropic.com/research/april-23-postmortem)
- **[8]** [Anthropic 發布 Claude Opus 4.6，2026 年 2 月 5 日](https://www.anthropic.com/news/claude-opus-4-6)
- **[9]** [Anthropic 發布 Claude Opus 4.7，2026 年 4 月 16 日](https://www.anthropic.com/news/claude-opus-4-7)
- **[10]** [Claude Code 團隊怎麼做程式碼審查，2026 年 10 月 15 日](https://claude.dev/blog/solving-code-review-at-anthropic/)
- **[11]** [Claude Code 與 Claude 應用程式的修改量和回退率，2026 年 12 月 8 日](https://claude.dev/blog/our-prs-doubled-every-45-days/)
- **[12]** [Fiona Chen 與 James Stratton〈Artificial Intelligence in the Firm: Bottlenecks in Software Production〉，2026 年 12 月 16 日版](https://fion.ac/jellyfish.pdf)
- **[13]** [Anthropic〈How AI is changing AI research〉，2026 年 12 月 21 日](https://www.anthropic.com/research/ai-changing-ai-research)
- **[14]** [瀏覽器專案 swb 的說明頁](https://github.com/senko/swb)
- **[15]** [程式語言 rattle 的說明頁](https://github.com/anthropics/rattle)
- **[16]** [Omarchy 官方網站](https://omarchy.org/)
- **[17]** [NeoTeo 整理 Anthropic 上市申請文件裡的程式碼數字，2026 年 11 月 5 日](https://www.neoteo.com/en/what-anthropics-claude-coding-metrics-measure)
- **[18]** [Anthropic Institute 談 AI 如何加速 AI 開發](https://www.anthropic.com/institute/recursive-self-improvement)
