---
title: "AI 越聰明，我越在意誰能把事情做完"
seo_title: "Agency > Intelligence：AI 越聰明，越要看誰能把事情做完（Karpathy、AI Agent 與技術管理）"
date: 2026-12-10
published: true
categories: [technical]
tags: [AI Agent, Agency, 主動性, 技術管理, 軟體工程, Andrej Karpathy, 驗證]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/agency-over-intelligence.jpg
cover_alt: "水手服少女單膝跪在深藍色的機房裡，用扳手把最後一段發光的管線接上；右邊的綠色指示燈亮了，身旁的平板上是三個打勾，左邊半空浮著幾張還沒接上的藍圖"
hero_image: true
cta_context: agentic
related_posts:
  - all-code-is-slop-verification-evidence
  - poteto-work-handoff
  - harness-loop-graph-ai-agent-layers
description: "從 Karpathy 的 Agency > Intelligence 談起：理解問題之後，誰會查證、修正、驗到能交付？給要把工作交給人或 AI 助理的人。"
keywords: Agency,Intelligence,主動性,能動性,AI Agent,AI 助理,Andrej Karpathy,Bandura,技術管理,交辦,驗證,執行意圖,史旺基
---

把一件事交給 AI 之後，還剩多少工作要我收尾？

我評估 AI 助理時，越來越在意這個問題。

模型的推理能力當然重要。理解需求、讀懂程式、找出問題，每一項都要能力。但在實際工作裡，我還想知道三件事：資料不足時，它會查證到什麼程度？第一次嘗試失敗後，它能不能找出原因？交付之前，它有沒有確認東西真的能用？

如果每個環節都要我提醒，最後再由我收拾沒做完的部分，那麼再漂亮的回答，對我的幫助也有上限。

Andrej Karpathy 在 2025 年 2 月 24 日（台灣時間 25 日凌晨）的一則貼文，給了我一個思考這種落差的切入點。他自己寫的部分，原文是這樣：[[1]](https://x.com/karpathy/status/1894099637218545984)

> Agency > Intelligence
>
> I had this intuitively wrong for decades, I think due to a pervasive cultural veneration of intelligence, various entertainment/media, obsession with IQ etc. Agency is significantly more powerful and significantly more scarce. Are you hiring for agency? Are we educating for agency? Are you acting as if you had 10X agency?

用中文說：他幾十年來在這件事上直覺都是錯的，他猜原因是文化普遍推崇智力、影視媒體的影響，還有對 IQ 的執著；在他看來，agency 比智力更有力量，也稀少得多。然後他丟出三個問題：你有沒有照 agency 來招募？我們有沒有照 agency 來教育？你自己的行動，像不像擁有十倍的 agency？

貼文後半，他貼了一段 Grok 對 agency 的說明，並說這個解釋「~close」（差不多）。

<details class="article-glossary">
  <summary><strong>貼文後半：他引用的 Grok 說明原文</strong>（點開）</summary>
  <blockquote>
    <p>Grok explanation is ~close:</p>
    <p>“Agency, as a personality trait, refers to an individual's capacity to take initiative, make decisions, and exert control over their actions and environment. It’s about being proactive rather than reactive—someone with high agency doesn’t just let life happen to them; they shape it. Think of it as a blend of self-efficacy, determination, and a sense of ownership over one’s path.</p>
    <p>People with strong agency tend to set goals and pursue them with confidence, even in the face of obstacles. They’re the type to say, “I’ll figure it out,” and then actually do it. On the flip side, someone low in agency might feel more like a passenger in their own life, waiting for external forces—like luck, other people, or circumstances—to dictate what happens next.</p>
    <p>It’s not quite the same as assertiveness or ambition, though it can overlap. Agency is quieter, more internal—it’s the belief that you <em>can</em> act, paired with the will to follow through. Psychologists often tie it to concepts like locus of control: high-agency folks lean toward an internal locus, feeling they steer their fate, while low-agency folks might lean external, seeing life as something that happens <em>to</em> them.”</p>
  </blockquote>
</details>

我把這句話當成一個值得追問的提醒。AI 開始參與工作之後，更要仔細看：從理解問題到事情完成，中間到底缺了什麼？

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>聰明只是前半段</strong>：理解問題之後，還要有人查證、修正、驗證到可以交付。我評估 AI 助理，看的是交辦之後我還要收尾多少。</li>
    <li><strong>「大於」是 Karpathy 的價值判斷</strong>：它不是研究結論。知識、判斷、資源與環境仍然重要，主動也不保證目標值得追求。</li>
    <li><strong>AI Agent 可不可靠，要看整個系統</strong>：除了模型，還有給它的工具、工作紀錄、回饋與驗證機制。只把指令改成「請更主動一點」，能解決的事有限。</li>
    <li><strong>「已完成」要附可以檢查的證據</strong>：助理說做好了，和事情真的做好，是兩件事。會改變外部世界的操作，授權要分層。</li>
    <li><strong>主動性需要條件</strong>：管理者先說清楚目標、限制與可以自行處理的範圍；個人把「我要更主動」寫成「如果遇到某個情況，就做某個動作」。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">一句話裡的問題</span><ol class="article-toc-items">
      <li><a href="#agency">主動性：讓意圖開始影響現實</a></li>
      <li><a href="#why-viral">這句話為什麼快兩年了還在流傳</a></li>
      <li><a href="#done-standard">產出變容易之後，完成的標準要更清楚</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">放進工程現場</span><ol class="article-toc-items">
      <li><a href="#repair">用一次軟體修復，看交辦差在哪裡</a></li>
      <li><a href="#system">AI Agent 的品質，要看整個系統怎麼工作</a></li>
      <li><a href="#evidence">「已完成」要附可以檢查的證據</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">人這一邊</span><ol class="article-toc-items">
      <li><a href="#management">管理者要替主動性準備條件</a></li>
      <li><a href="#habits">把主動性練成具體的工作習慣</a></li>
      <li><a href="#closing">我想交辦的，是事情本身</a></li>
    </ol></li>
  </ol>
</nav>

## 主動性：讓意圖開始影響現實 {#agency}

Agency 常譯為「能動性」。這個詞有點抽象，所以這篇後面一律叫它「主動性」，意思是：一個人能形成目標、採取行動，並根據結果持續調整，讓事情往自己選的方向前進。

心理學家 Albert Bandura 說，人的 agency 透過四項功能運作：形成意圖、預想未來、調節自己的行為，以及反思自己的判斷。他也把「透過別人協助」與「集體合作」達成目標，算進 agency 的形式。[[2]](https://www.albertbandura.com/albert-bandura-agency.html)

| Bandura 的四項功能 | 白話 |
|---|---|
| 意圖（intentionality） | 形成意圖，連同行動計畫與實現它的策略 |
| 預想（forethought） | 訂下目標、預想行動可能的結果，用來引導和激勵現在的自己 |
| 自我調節（self-reactiveness） | 不只做計畫，也在過程中調節自己的行為 |
| 自我反思（self-reflectiveness） | 檢視自己的能力、想法與行動站不站得住腳，必要時修正 |

照這個定義，「主動」多了一層意思。開始做只是其中一部分；觀察事情有沒有改善、發現錯誤後修改做法，同樣重要。懂得找誰幫忙、怎麼取得必要資源，也是主動性的表現。

一個人很有衝勁，卻始終不願檢查方向，可能只是把錯誤推得更遠。另一個人話不多，但會釐清問題、找出下一步、協調需要的人，並在有新證據時調整計畫。我會更願意和後者一起工作。

不過，我對 Karpathy 那個「大於」保留一點距離。它是他的價值判斷，不能直接當成「主動性在所有情境都比智力更能預測成功」的研究結論。人的知識、判斷、資源與環境仍然重要，主動性也不能保證目標本身值得追求。

我真正想討論的是：**當我們已經具備一定能力，也拿得到必要工具，還能不能把理解變成有效的行動？**

## 這句話為什麼快兩年了還在流傳 {#why-viral}

這則貼文發出快兩年了，我最近還是常在時間軸上看到它。先看數字（2026-12-10 在 X 上讀到的）：觀看約 1,197 萬次、5.3 萬個喜歡、約 1.2 萬次轉貼、約 4 萬次收藏。[[1]](https://x.com/karpathy/status/1894099637218545984)

參與的人也很有代表性。這則貼文本身是引用轉貼，被引用的是創投 Y Combinator 的 Garry Tan 寫的一句話：「Intelligence is on tap now so agency is even more important」，意思是智力現在像自來水一樣打開就有，所以主動性更重要。Elon Musk 則在貼文底下回了兩個字：「Good point」。[[1]](https://x.com/karpathy/status/1894099637218545984) 到了 2026 年 12 月 9 日，Coinbase 的 Brian Armstrong 又引用轉貼了一次，只加一句「Agency is underrated」（主動性被低估了）。[[8]](https://x.com/brian_armstrong/status/2130719408708563208) 這大概就是它這幾天又回到大家眼前的直接原因。

至於它為什麼這麼耐傳，我的看法有三點。

**第一，它短到可以直接當標語。** 一個不等式、兩個名詞，不需要上下文就能轉貼。每個人都可以把自己的意思填進去：創業者讀成「動手比想清楚重要」，主管讀成「我要找會自己動的人」，求職者讀成「學歷沒那麼重要」。

**第二，它剛好回答了這兩年最多人在問的問題。** AI 讓「聰明」變得便宜，大家自然想知道：那什麼變貴了？Garry Tan 那句話就是最短的答案。而且每當有新的 AI 代理產品上線，「agent」「agency」這組字又被拿出來談一次，這則貼文就跟著被翻出來。

**第三，它很少讓讀的人不舒服。** 很少有人會覺得自己缺的是主動性。收藏數接近喜歡數的四分之三（我用上面的數字算的），我的解讀是很多人把它當成座右銘存起來，而不只是按個讚。

但一句話變成標語之後，有三個地方我會小心。

- **它幾乎無法反駁。** 成功了，是因為有主動性；失敗了，是主動性不夠。什麼結果都解釋得通的說法，拿來做決策的幫助有限。
- **它容易把制度的問題說成個人的問題。** 一個人「不夠主動」，有時候是因為沒有授權、沒有資料、做錯了只有他一個人扛。這一點後面談管理時會再說。
- **連原作者的定義都是約略的。** Karpathy 沒有自己定義 agency，他貼的是 Grok 的說明，並註明「~close」。轉貼的人嘴裡的 agency，未必是同一件事；它和「AI agent」的 agent 更不是同一件事，一個是人的特質，一個是軟體的架構。

所以我不打算爭論「大於」成不成立。比較有用的做法，是把它從標語拆回具體的行為，下面幾節都在做這件事。

## 產出變容易之後，完成的標準要更清楚 {#done-standard}

假設有兩位工程師，同樣拿得到 AI 工具，也都有足夠的技術基礎。

一位很快整理出三種架構，列出優缺點，然後等下一個指示。另一位也做了比較，但接著找出最關鍵的未知，做一個小型驗證，記下結果，再把需要決策的部分帶回來討論。

兩人都可能很聰明。差別出現在分析之後：誰讓團隊多知道了一件事、少承擔一個未知，或更接近可以使用的成果？

如果 AI 縮短了查資料、寫初稿、產生程式的時間，我認為工作的瓶頸可能跟著移動。原本難在「做不出來」，後來卡住的可能是「不知道先做什麼」「做了卻沒驗證」「沒有人願意處理最後那段麻煩事」。

所以我不會只用產出量衡量 AI 的價值。十頁分析、幾千行程式、漂亮的介面，都可能是有用的中間成果；它們離目標還有多遠，要另外判斷。

產出越容易取得，我越需要知道：這份分析解答了哪個疑問？這段程式處理了哪個失敗情境？這個介面有沒有讓使用者完成原本要做的事？

否則，團隊可能只是更快地累積需要別人收尾的工作。

為什麼寫得快了、難的那一半還在，我在學習區的〈[打字變快之後，難的那一半為什麼還在]({{ '/education/software-engineering/essence-and-accident/' | relative_url }})〉另外畫了一張圖說明。

## 用一次軟體修復，看交辦差在哪裡 {#repair}

下面是一個**假設的**工程情境。

某個系統偶爾在重試之後產生重複紀錄，團隊要找出原因並準備修補。負責人已經拿到測試環境、相關程式碼，以及經授權可查閱的紀錄；這次的交付範圍，是可供審查的修補版本與驗證結果。

如果只回答「可能是競態條件，建議加入冪等性機制」，方向或許合理，但團隊仍然不知道問題發生在哪裡。（競態條件是兩個動作搶著同時進行，先後順序不同，結果就不同。冪等性是同一個操作重複送出時，不會多做一次原本只該做一次的事。）

要讓問題繼續往前走，得把猜測變成可以檢查的東西：先確認重複怎麼發生，在測試環境建立重現方式，再針對原因修改，檢查原本的失敗情境與必要的正常流程。最後，把變更、驗證證據、影響範圍，以及仍需決定的事項整理清楚。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="agency-over-intelligence" href="{{ '/assets/img/technical/agency-over-intelligence/handoff-chain.svg' | relative_url }}"><img width="840" height="474" src="{{ '/assets/img/technical/agency-over-intelligence/handoff-chain.svg' | relative_url }}" alt="一次修補要走四步：先重現、再修改、接著檢查、最後交代變更與證據；做完得到的是「修補版本已完成驗證」，和「正式環境問題已解決」是兩個不同的狀態。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="agency-over-intelligence-mobile" href="{{ '/assets/img/technical/agency-over-intelligence/handoff-chain-mobile.svg' | relative_url }}"><img width="400" height="904" decoding="async" src="{{ '/assets/img/technical/agency-over-intelligence/handoff-chain-mobile.svg' | relative_url }}" alt="一次修補要走四步：先重現、再修改、接著檢查、最後交代變更與證據；做完得到的是「修補版本已完成驗證」，和「正式環境問題已解決」是兩個不同的狀態。" class="img-fluid"></a>
  <figcaption>只給方向，團隊還是不知道問題在哪；走完四步，才有東西可以審查。自製示意圖，內容是本文的假設情境，不是實際案例。</figcaption>
</figure>

如果查到一半發現缺少權限，一個有幫助的回報可以是：

> 目前已排除 A、B，剩下 C 需要某段紀錄才能確認；請協助取得這個範圍的資料，取得後我會用這個方法驗證。

這樣回報，接手的人知道工作做到哪裡，也知道自己要做什麼。

在這個例子裡，「修補版本已完成驗證」和「正式環境問題已解決」是兩個不同的狀態。部署、後續觀察與正式結案，仍要照團隊的權責安排進行。把完成的範圍說精確，本身就是可靠交付的一部分。（從修好到真的上線，中間要過哪幾關，可以看〈[程式上線前要過哪幾關，部署管線一張圖看懂]({{ '/education/software-engineering/deployment-pipeline/' | relative_url }})〉。）

我期待的主動性，就是在已知目標與授權範圍內，願意把這些必要的工作接起來。遇到真的需要別人決定的地方，再帶著證據與選項去討論。

## AI Agent 的品質，要看整個系統怎麼工作 {#system}

把這個觀點放到 AI，要先分清楚兩件事：人的主動性牽涉心理與社會行動；AI Agent 是工程系統。我們可以比較兩者怎麼推進任務，但不能因此把人的意圖、意識或道德責任直接套到模型上。

Anthropic 在〈Building effective agents〉裡區分了兩種架構。一種是固定流程（workflow）：模型和工具照預先寫好的程式路徑運作。另一種才叫 agent：由模型自己動態決定流程和要用哪些工具。文章也提醒，先找最簡單、夠用的方案，有需要再增加複雜度；自主程度高的系統，常常是拿延遲和成本去換比較好的任務表現。[[3]](https://www.anthropic.com/research/building-effective-agents)

這對產品設計有個直接的影響：工作步驟已經清楚的話，固定流程可能就很好；每一步都得根據新資訊決定下一步時，才更需要動態規劃的能力。

不論用哪種架構，我會先確認系統知不知道自己現在在哪裡。它拿到了哪些資料？已經做了哪些修改？哪些結果驗證過？哪些還只是推測？

Anthropic 在另一篇談長時間執行的 agent 的工程文章裡，描述過兩種失敗：一種是想一口氣做完，做到一半，模型一次能處理的內容量就用完了，留下沒做完也沒紀錄的半成品給下一輪；另一種是後來接手的那一輪看到已經有進度，就直接宣告整件事完成。他們的改善做法，是先列出完整的功能清單、留下進度紀錄、一次只做一項功能，並要求像真人使用者那樣從頭到尾測過。[[4]](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)

我的延伸理解是：評估一個 AI 助理，除了模型能力，也要檢查給它的工具、工作紀錄、回饋與驗證機制。只把指令改成「請更主動一點」，能解決的事有限。

舉兩個例子。系統如果沒有可以讀取的任務狀態，下一次執行就可能重做已經完成的工作；工具如果只回傳模糊的成功訊息，它就很難判斷外部操作是不是真的生效。這些都要在設計時處理。

## 「已完成」要附可以檢查的證據 {#evidence}

我認為 AI 產品最容易被忽略的細節，是誰有資格宣告任務結束。

Anthropic 在〈Demystifying evals for AI agents〉裡，把「執行紀錄」和「最終結果」分開定義。它用訂機票說明：助理在紀錄最後說「機票已訂好」，但結果要看的是，環境的資料庫裡是不是真的有這筆訂位。文章也指出，評估一個 agent，評的是執行框架（harness，包住模型、替它接上工具和流程的那層程式）和模型一起運作的結果。[[5]](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="agency-over-intelligence" href="{{ '/assets/img/technical/agency-over-intelligence/transcript-vs-outcome.svg' | relative_url }}"><img width="840" height="458" src="{{ '/assets/img/technical/agency-over-intelligence/transcript-vs-outcome.svg' | relative_url }}" alt="助理說「機票已訂好」屬於執行紀錄；資料庫裡有沒有這筆訂位才是最終結果。宣告完成之前，要看的是最終結果。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="agency-over-intelligence-mobile" href="{{ '/assets/img/technical/agency-over-intelligence/transcript-vs-outcome-mobile.svg' | relative_url }}"><img width="400" height="760" decoding="async" src="{{ '/assets/img/technical/agency-over-intelligence/transcript-vs-outcome-mobile.svg' | relative_url }}" alt="助理說「機票已訂好」屬於執行紀錄；資料庫裡有沒有這筆訂位才是最終結果。宣告完成之前，要看的是最終結果。" class="img-fluid"></a>
  <figcaption>說了什麼，和環境裡留下什麼，要分開看。自製示意圖，依據 Anthropic〈Demystifying evals for AI agents〉（2026-01-09）的定義與訂票例子；查核日 2026-12-10。</figcaption>
</figure>

這個區分很實用。

寫出檔案後，要確認檔案存在、內容符合需求；修好程式後，要用適當的方式驗證目標行為；做完研究後，要檢查引用能不能支持結論。每一種任務，都應該事先說清楚，什麼證據足以支持「完成」。哪些確認可以交給機器每次跑、哪些要留給人判斷，〈[分清檢查和測試，才知道哪些該交給機器]({{ '/education/software-engineering/checking-vs-testing/' | relative_url }})〉有一張對照圖。

我會用下面幾個問題檢查交付品質。比較不同系統時，要盡量維持相同的任務、資訊與授權條件。

| 評估面向 | 我想確認的事 |
|---|---|
| 結果是否達標 | 最後的檔案、程式或系統狀態，符不符合事先約定的驗收條件？ |
| 人還要補多少工作 | 使用者花了多少時間補資料、修錯、重做，或提醒已經講過的要求？ |
| 遇到失敗怎麼處理 | 能不能根據錯誤訊息調整方法？解決不了時，能不能交代已知事實與具體阻礙？ |
| 完成宣告是否可信 | 它說完成的項目裡，有多少經過檢查仍未達標？ |
| 成本是否合理 | 把等待、運算與人工檢查都算進去，整個流程還有沒有價值？ |

這些面向要一起看。詢問次數變少，如果靠的是擅自猜測重要需求，反而可能增加返工；測試做了很多，如果都沒碰到真正的風險，也未必增加可信度。

我想減少的是無效的來回，要留下的是必要的決策與驗證。

會改變外部世界的操作，還要把權限放進系統設計。例如讀取資料、產生草稿、修改測試環境、部署正式服務，可以有不同的授權層級。涉及不可逆變更或外部承諾的步驟，應該由流程與工具權限共同約束。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="agency-over-intelligence" href="{{ '/assets/img/technical/agency-over-intelligence/authority-ladder.svg' | relative_url }}"><img width="840" height="448" src="{{ '/assets/img/technical/agency-over-intelligence/authority-ladder.svg' | relative_url }}" alt="讀取資料、產生草稿、修改測試環境、部署正式服務，可以設成四個不同的授權層級；涉及不可逆變更或外部承諾的步驟，由流程與工具權限共同約束。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="agency-over-intelligence-mobile" href="{{ '/assets/img/technical/agency-over-intelligence/authority-ladder-mobile.svg' | relative_url }}"><img width="400" height="566" decoding="async" src="{{ '/assets/img/technical/agency-over-intelligence/authority-ladder-mobile.svg' | relative_url }}" alt="讀取資料、產生草稿、修改測試環境、部署正式服務，可以設成四個不同的授權層級；涉及不可逆變更或外部承諾的步驟，由流程與工具權限共同約束。" class="img-fluid"></a>
  <figcaption>授權可以一級一級分開給。自製示意圖，四個層級是本文舉的例子；階梯只表示先後，不代表風險大小的比例。</figcaption>
</figure>

在這個安排下，AI 可以先完成被授權的準備工作，把待批准的內容做到具體、可以檢查，再把決策交回適當的人。這樣的自主性，才有機會減輕管理負擔。

## 管理者要替主動性準備條件 {#management}

Karpathy 把 agency 帶進招募與教育，我認為可以再延伸到管理制度。

假設主管要求團隊主動解決問題，卻沒有交代優先順序，也沒有提供必要資料；任何小決定都要逐級核准，最後又只用結果追究個人責任。遇到這種情況，我會先檢查工作安排出了什麼問題。

Bandura 的理論本來就把人的 agency 放在社會結構裡理解：人既是社會系統的產物，也是它的塑造者（原文「people are producers as well as products of social systems」）。[[6]](https://www.annualreviews.org/content/journals/10.1146/annurev.psych.52.1.1) 把這個觀點放進組織，是我的管理推論：希望成員主動，就要讓他們知道自己能決定什麼、可以用哪些資源，以及出現哪些情況時要往上報。

我會先把交辦條件說清楚：

- 要達成什麼結果。
- 目前最重要的限制。
- 可以自行處理的範圍。
- 誰能協助移除阻礙。

接著，在合理的節點看成果與證據，並給回饋。

責任與資源也要相稱。把所有缺口都交給最可靠的人補上，長期下來可能只是讓工作更依賴少數人。對我來說，好的管理要讓有效的做法能被其他人接續，而不只是找到願意一直撐住的人。

招募也一樣。我會更想了解候選人曾經怎麼處理資訊不足的問題、怎麼取得協助、怎麼發現自己判斷錯了。如果安排情境題，就給相同的背景與時間，觀察他怎麼拆解、求證、協作與收尾。表達自信可以是優點，但交付行為要另外看。

主動性也包含提出「這件事應該暫停」的能力。當目標已經失去價值，或風險超出可以接受的範圍，能帶著證據建議調整方向，同樣值得信任。

## 把主動性練成具體的工作習慣 {#habits}

對個人來說，「我要更主動」太籠統。比較有用的起點，是挑出自己經常停住的那一步，事先決定要怎麼處理。

Gollwitzer 與 Sheeran 在 2006 年的統合分析（把許多研究的結果合起來算）研究了「執行意圖」：預先指定「遇到某個情境，就採取某個行動」。研究支持這類具體計畫有助於達成目標。[[7]](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes) 要注意的是，它支持的是一種行動策略，不能拿來宣稱整體的主動性一定會提高多少。

延伸到知識工作，我會把它寫成這樣：

- 如果查了一小時資料還沒有收斂，就列出目前最重要的三個未知，選一個能低成本驗證的問題。
- 如果任務卡在別人的決定，就整理已完成的部分、可選方案，以及需要對方判斷的事項。
- 如果準備宣告完成，就回到最初的驗收條件，逐項確認有哪些證據。
- 如果新資訊推翻原本的假設，就更新計畫，並說明哪些結論要撤回。

這些是我提出的工作練習，怎麼用還要配合任務性質。它們的共同點，是把抽象的積極態度，變成遇到具體情況時做得出來的動作。

技術教育也可以往這個方向設計。除了要求學生理解概念、完成範例，還可以給一個有邊界的小型問題，讓他們自己找出缺少的資訊、使用工具、驗證結果，最後交代哪些地方仍然不確定。

如果學生可以使用 AI，我更想看的是：他怎麼選擇問題、怎麼檢查 AI 的建議、怎麼處理失敗，以及怎麼說明自己為什麼相信成果可用。這些過程，能讓「我知道怎麼做」逐漸接近「我能把它完成」。

## 我想交辦的，是事情本身 {#closing}

從 Karpathy 的提醒往下想，我對 AI 的期待可以說得更具體。

我仍然希望模型更聰明，也希望它在資料不足時誠實承認限制。但在能力之外，我還想看到持續推進、適時修正，以及有根據的完成判斷。

和人合作也一樣。我會珍惜那些能讓工作逐步變清楚的人。他們不必事事都會，也不必獨自解決每個問題；他們會讓大家知道進度、風險與下一步，讓需要協助的人有辦法加入。

信任就是在這些具體的行為裡累積的。

AI 能提供多少智慧，值得關注；這些智慧最後怎麼進入流程、改善判斷、完成工作，也同樣值得花時間。

**下一次評估一個人、一個團隊或一個 AI 系統時，我會多問一句：這次交辦，讓什麼事情真的往前走了？**

## 參考資料

- **[1]** [Andrej Karpathy：Agency > Intelligence（X 貼文，2025-02-24）](https://x.com/karpathy/status/1894099637218545984)；貼文後半引用 Grok 對 agency 的說明，全文另以[當日公開郵件討論串的轉引](https://redfish.com/pipermail/friam_redfish.com/2025-February/017658.html)交叉核對
- **[2]** [Albert Bandura：Agency（作者網站）](https://www.albertbandura.com/albert-bandura-agency.html)
- **[3]** [Anthropic：Building effective agents（2024-12-19）](https://www.anthropic.com/research/building-effective-agents)
- **[4]** [Anthropic：Effective harnesses for long-running agents（2025-11-26）](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)
- **[5]** [Anthropic：Demystifying evals for AI agents（2026-01-09）](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- **[6]** [Albert Bandura：Social Cognitive Theory: An Agentic Perspective，《Annual Review of Psychology》52，1–26，2001](https://www.annualreviews.org/content/journals/10.1146/annurev.psych.52.1.1)
- **[7]** [P. M. Gollwitzer、P. Sheeran：Implementation Intentions and Goal Achievement: A Meta-Analysis of Effects and Processes，《Advances in Experimental Social Psychology》38，69–119，2006（作者研究單位書目頁）](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)
- **[8]** [Brian Armstrong：引用轉貼 Karpathy 貼文並寫「Agency is underrated」（X 貼文，2026-12-09）](https://x.com/brian_armstrong/status/2130719408708563208)
