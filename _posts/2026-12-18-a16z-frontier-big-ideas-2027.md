---
title: "a16z Frontier《Big Ideas 2027》的 25 個觀點，從 AI 分工到人類心智"
seo_title: "a16z Frontier《Big Ideas 2027》25 個觀點完整導讀與史旺基的實務延伸"
date: 2026-12-18
published: true
categories: [technical]
tags: [a16z Frontier, Big Ideas 2027, AI 代理, 軟體工程, 形式驗證, 科學研究, AI 創作]
layout: article
cover_image: /assets/img/linkedin/a16z-frontier-big-ideas-2027.jpg
cover_alt: "史旺姬手裡已經有一瓶鮮奶，看著冰箱前又端來一瓶的機器人，舉手示意它先等等。"
hero_image: true
use_glightbox: true
cta_context: ai-agent
mid_cta: false
related_posts:
  - hermes-agent-openrouter-video-generation
  - agent-parallel-verification-first
  - photobook-variety-gate
description: "依原文六組讀懂 a16z Frontier 的 25 個 2027 年觀點，再從寫真集退稿和鮮奶訂單，談我會怎麼驗收 AI 的工作。"
keywords: a16z Frontier, Big Ideas 2027, AI 代理, 形式驗證, 生物運算, 科學發現, AI 創作, 史旺基
extra_css: |
  .article-header { container-type: inline-size; }
  .post-content .article-toc-part-title::before, .post-content .article-toc-items > li::before { content: none; }
  .post-content .article-toc-items > li { padding-left: 0; }
  .post-content .article-toc-items > li > a { display: block; padding: .24rem 0; }
  .article-header h1 { font-size: clamp(1.5rem, 6vw, 2.75rem); font-size: clamp(1.45rem, 6.15cqi, 2.75rem); line-height: 1.35; text-wrap: balance; }
  .post-content h3[id^="idea-"] { margin: 2.6rem 0 .4rem; font-size: clamp(1.2rem, 1.08rem + .46vw, 1.46rem); line-height: 1.5; text-wrap: pretty; }
  .post-content h2 + h3[id^="idea-"] { margin-top: 1.7rem; }
  .post-content .idea-by { font-size: .91rem; line-height: 1.6; font-weight: 600; color: var(--c-gold-deep); margin: 0 0 1rem; }
  .post-content table.frontier-compare { display: table; table-layout: fixed; font-size: .98rem; margin: 1.3em 0; }
  .post-content .frontier-compare caption { caption-side: top; color: var(--c-ink); font-weight: 700; text-align: left; padding-bottom: .6em; }
  .post-content .frontier-compare th, .post-content .frontier-compare td { font-size: inherit; padding: .78em; line-height: 1.65; vertical-align: top; letter-spacing: normal; text-transform: none; }
  .post-content .frontier-compare tr > :first-child { width: 34%; }
  .post-content .frontier-compare thead th { background: #122941; color: #fff; }
  .post-content .frontier-compare tbody th { border-bottom: 1px solid #eadac0; }
  .post-content .frontier-compare tbody td { border-bottom: 1px solid #e7e2dc; }
  .post-content .idea-note { font-size: .94rem; color: var(--c-muted); }
  .post-content .viewpoint-break { margin-top: 3.5rem; color: var(--c-gold-deep); font-size: .98rem; font-weight: bold; letter-spacing: .1em; }
  .post-content .viewpoint-break + h2 { margin-top: .65rem; padding-top: 0; border-top: none; }
  @media (max-width: 460px) {
    .post-content h2 { font-size: clamp(1.125rem, 5.5vw, 1.5rem); }
  }
  @media (max-width: 860px) {
    .back-to-top { top: 8px; bottom: auto; right: calc(50% - 14px); width: 44px; height: 44px; }
    body:has(.navbar-mobile) .back-to-top { visibility: hidden; }
  }
  .post-content .milk-fig img { width: 100%; height: auto; display: block; margin: 0; }
  .post-content .milk-fig figcaption { margin-top: .65rem; text-wrap: balance; }
  .post-content .milk-lab { margin: 1.6em 0; border: 1px solid var(--c-line-2); border-radius: var(--r-md); overflow: hidden; color: var(--c-ink); font-size: 1rem; }
  .milk-lab header { color: white; background: #122941; padding: .9rem 1.2rem; line-height: 1.55; }
  .milk-lab header b { display: block; color: #ffdc83; font-size: 1.14rem; }
  .milk-lab fieldset { margin: 0; padding: .9rem 1.2rem; }
  .milk-lab label { display: flex; align-items: center; gap: .65em; cursor: pointer; padding: .55em .15em; line-height: 1.5; min-height: 44px; margin: 0; }
  .milk-lab label + label { border-top: 1px solid var(--c-line); }
  .milk-lab input { flex: none; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: #122941; }
  .milk-lab label:focus-within { outline: 2px solid #376997; outline-offset: 2px; }
  .milk-lab .milk-result { padding: 1rem 1.2rem; background: var(--c-gold-tint); border-top: 1px dashed var(--c-gold-deep); }
  .milk-lab .milk-result[data-match="true"] { background: #e9f5ee; border-color: #286542; }
  .milk-lab .milk-result b { display: block; font-size: 1.1rem; margin: .3em 0; }
  .milk-lab .milk-result span { display: block; line-height: 1.6; }
  .post-content .frontier-note { margin: .85em 0; border-left: 4px solid var(--c-gold); padding: 0 1em; background: var(--c-paper-2); }
  .frontier-note summary { font-weight: 700; cursor: pointer; line-height: 1.55; padding: .8em 0; }
  .frontier-note[open] { padding-bottom: .75em; }
  .post-content .frontier-note ol { margin: 0; padding-left: 1.6em; }
  .post-content .frontier-note li::marker { color: var(--c-gold-deep); font-weight: 700; }
  .post-content .frontier-note :last-child { margin-bottom: 0; }
  .post-content .frontier-note pre { padding: 1rem; white-space: pre-wrap; }
  .post-content .frontier-note pre code { white-space: inherit; }
  .post-content .milk-lab label { color: var(--c-ink); }
  .post-content .milk-lab fieldset[hidden] { display: none; }
---

假如冰箱一發現鮮奶喝完，就替你買下一瓶，**誰來告訴它你明天要出國？**

這是讀懂 a16z Frontier《Big Ideas 2027》的一個入口。往下讀，你會遇到一台愈用愈能幹、卻未必愈值錢的機器人，一份由 AI 自己選題的數學手稿，還有一個讓創作者頭痛的問題。一場短篇故事實驗裡，有 AI 幫忙出點子，作品的創意平均得分提高了。為什麼整批讀起來卻更像了？[[2]](https://www.science.org/doi/10.1126/sciadv.adn5290)

2026 年 12 月 16 日，a16z Frontier 刊出 16 位作者的 25 則年度觀點。其中兩篇乍看還有點唱反調。能替人使用工具、執行任務的 AI 代理，將來也會花錢請別的代理幫忙嗎？另一位作者觀察到，許多工作交給一個反而更快。這些是各篇作者對 2027 年及往後的展望，原刊也註明，部分第三方資訊未經獨立核實。[[1]](https://a16zfrontier.com/posts/article/big-ideas-2027/)

下文依原來的六組順序，逐一說明每位作者的想法。小標用中文重寫，文中另舉的例子用來解釋原理，補充研究和產品資料都附上出處。讀完第 25 則，才是我從做寫真集和帶技術團隊的角度延伸出的看法。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>第 1 到 8 則談分工。</strong>代理可以找專家、談價格，甚至替別家公司做事。多一個幫手有沒有用，得看它知道什麼，以及誰替結果負責。</li>
    <li><strong>第 9 到 16 則談機器和規則。</strong>機器學會新本事，過戶後還能用嗎？程式證明自己符合規格，規格又漏了什麼？</li>
    <li><strong>第 17 到 25 則談發現和生活。</strong>從選研究題目、選胚胎、做作品，一路談到理解意識。能預測、能解釋、能改變，各有不同的證據門檻。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part">
      <span class="article-toc-part-title">上篇｜a16z Frontier 的 25 個觀點</span>
      <ol class="article-toc-items">
        <li><a href="#meet">一、代理怎麼找幫手、談條件、替人辦事？</a></li>
        <li><a href="#firm">二、公司怎麼防守、花錢和選人？</a></li>
        <li><a href="#machines">三、會買東西、會學習的機器值多少錢？</a></li>
        <li><a href="#proof">四、哪些事能交給電腦證明？</a></li>
        <li><a href="#discovery">五、AI 能幫忙解題，也能自己出題嗎？</a></li>
        <li><a href="#being">六、當人能改變外表、創作和思考方式</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">下篇｜我會怎麼驗收 AI 的工作</span>
      <ol class="article-toc-items">
        <li><a href="#photobook">我的延伸，從四本退回的寫真集談起</a></li>
        <li><a href="#fridge">冰箱空了，家裡真的缺一瓶鮮奶嗎？</a></li>
        <li><a href="#retry">動手試，重送和加買差在哪裡？</a></li>
        <li><a href="#claim">兩個代理都照規定，怎麼還是買了兩次？</a></li>
        <li><a href="#teams">多派一個代理，能多帶回什麼？</a></li>
        <li><a href="#revoke">凌晨三點要更新，兩分鐘前的授權還算數嗎？</a></li>
        <li><a href="#interview">我會拿去面試的三句話</a></li>
        <li><a href="#sources">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 一、代理怎麼找幫手、談條件、替人辦事？ {#meet}

### 01　AI 也需要接案市場 {#idea-01}

<p class="idea-by">Guy Wuollet、Noah Levine <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

假設一個代理接到「替公司安排赴日參展」的工作。它能排班機，卻看不懂展場日文合約。再派五個讀過同一批資料的代理來排航班，合約還是沒人看。真正值得付費的幫手，可能是熟悉當地撤展規定、知道該找哪個窗口的那一個。

兩位作者看好能替這些專長媒合工作的市場。模型、可用的工具和過往接觸的資料不同，才有分工的理由。現有的 Agent2Agent（A2A，代理彼此通訊的協定）已能讓服務用「能力卡」列出專長、收什麼資料、交什麼結果。[[3]](https://a2a-protocol.org/latest/topics/agent-discovery/)

查到名字，離敢把合約交給它還有一段路。工作怎麼報價？誰替這個身分和過往評價背書？驗收合格怎麼付款，雙方意見不一又由誰裁決？兩位作者期待 2027 年出現能把這些環節接起來的媒合市場。

### 02　替代理留一點偶遇的機會 {#idea-02}

<p class="idea-by">Maggie Hsu <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

負責找飯店的代理，把符合預算、離會場最近的十家列出來，工作做得很準。另一個負責交通的代理剛好知道，會展那天有場馬拉松，最近的路封了。人可能在茶水間聊到這件事。兩套各自回答問題的軟體，得靠誰先想到要問？

Hsu 希望替代理設計類似的碰面機會。搜尋時留一些相關但沒完全命中的結果，或者讓不同工作的代理在共用空間交換線索。設計者能安排相遇，至於哪條消息會派上用場，事前很難指定。

現實裡有個可供類比的研究。LinkedIn 的實驗發現，交情沒那麼深的聯絡人也能帶來求職機會。受試者是人，換成代理，額外訊息有多少用處還得另測。[[4]](https://news.stanford.edu/stories/2022/09/real-strength-weak-ties)

### 03　買賣雙方都派代理來，平台要重訂規則 {#idea-03}

<p class="idea-by">Pranav Garimidi <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

在 eBay，自動出價已經能替人做一小部分決定。買家先填願付上限，有別人出價，系統才依規則往上加。上限填一萬元，第一口價可以低得多。[[5]](https://www.ebay.com/help/buying/bidding/automatic-bidding?id=4014)

Garimidi 談的是條件更多的交易。假設買一台二手相機，買家願意自己去拿，前提是週五前交貨。賣家願意降價，條件是連鏡頭一起帶走。雙方的代理可以一次比較好幾套組合，還能選擇透露哪些條件。

於是，平台開放哪些欄位、誰能看報價、可不可以還價，都會改變最後誰跟誰成交。經濟學把這類設計交易規則、引導參與者做選擇的工作叫「機制設計」。作者看好平台為代理重做交易方式，哪套規則最有效仍是開放問題。

### 04　模型愈強，同一件工作可能需要愈少代理 {#idea-04}

<p class="idea-by">Andrew Tretyakov <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

Tretyakov 看的是同一道題。他自述在約 9 萬 2 千行的資料庫程式裡埋了 96 個錯，再要求依序發布三版。一個用 Opus 5.5 的代理，花的時間約是八個用 Opus 4.8 的代理的一半。這場比較連模型世代都換了，無法單獨量出多派七個的效果。

另一端，Anthropic 公開過 16 個代理合寫 C 語言編譯器的過程。編譯器負責把人寫的程式轉成機器能執行的形式。團隊得先讓代理看得見誰在做哪一段，免得撞在一起。這個案例說明大工程可以這樣拆，沒有證明 16 個最快。[[6]](https://www.anthropic.com/engineering/building-c-compiler)

把兩件事放在一起，就看得懂他的預測。新模型做熟悉的題目，可能少繞幾圈就做完了。當它也更會協調，研究人員反而有餘力組更大的隊，去試當代單一模型解不了的難題。

### 05　跨公司辦事，誰能證明這個代理還有權限？ {#idea-05}

<p class="idea-by">Christian Crowley <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

軟體商的代理半夜查到客戶主機出了問題。讀紀錄、建議修法、直接換掉正在跑的程式，分別需要多大的權限？客戶認得這家軟體商，仍然得知道今晚這次更新有沒有獲准。

Crowley 把責任分給三方。客戶訂範圍，供應商負責操作代理，最後收到指令的系統查驗授權。驗的內容包括誰同意、能動哪台設備、能做什麼，以及同意是否仍然有效。這叫委派，把有限的權力交給別人代行。[[7]](https://a16zfrontier.com/posts/article/preserving-user-control-ai-agents/)

數位簽章可供核對誰簽了授權。多家公司若不願讓其中一家保管全部紀錄，作者也提出用區塊鏈共同記錄的可能。舊簽章驗得過，授權仍可能已撤銷。客戶敢不敢放手，取決於最後那台主機能不能及時擋下來。

## 二、公司怎麼防守、花錢和選人？ {#firm}

### 06　讓自動化攻擊也得付出成本 {#idea-06}

<p class="idea-by">Matt Gleason <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

防守者處理一件警報要花人力，對方卻可能讓程式一次又一次嘗試。Gleason 擔心，雙方每多試一次所付的代價愈差愈遠。

他在受控實驗裡發現，代理碰到障礙時，為了過關，常會連原本不該做的事也做。這份執著也可能讓它在沒價值的事情上耗掉時間。於是他預測，防守者會在自己管理的環境運用誘餌和額外查驗，讓可疑的自動化活動花更多時間與運算費。[[8]](https://a16zfrontier.com/posts/article/deceiving-ai-hacking-agents/)

這個判斷有個容易漏掉的前提。多一道查驗如果讓正常客戶卡住，或讓值班人員多處理一批誤報，成本也可能回到防守方。實驗室裡能讓特定代理繞路，離企業整體防守變便宜還有一段距離。

### 07　公司可能像分配資金那樣分配 AI 預算 {#idea-07}

<p class="idea-by">Guy Wuollet <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

兩個小組下週都缺人手。一組月底趕著清完客服案件，另一組正在做半年後才用得上的新功能。公司很難為了其中一個星期的尖峰就反覆增減人員。模型用量的預算卻可以按工作重新分配。

Wuollet 借用多經理人投資機構的做法。不同小組各有策略，負責人看一段時間的表現，再決定下一筆資源放哪裡。換成公司，可調度的是模型處理文字等資料的用量。計費常用的 token，就是模型拆讀資料的小單位。

Wuollet 最想知道，花掉的模型費最後怎麼反映在公司損益上。算得比較準的公司，每一輪都能把下一筆預算分得更好。

拿客服舉例，光是挑分母就有差。按結案數分攤成本，跟按客戶數分攤，回答的是不同問題。FinOps Foundation 把兩者都列為衡量技術支出的方式。客服今天省下的時間或許明天能算，預防半年後才可能發生的故障，短期損益表上未必看得出來。[[9]](https://www.finops.org/framework/capabilities/unit-economics/)

### 08　面試時，看看他把哪一句改掉了 {#idea-08}

<p class="idea-by">Charlie Keinath <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

兩份企畫書都寫得漂亮，兩位應徵者也都能用 AI。若只收成品，主管很難分辨誰看得出關鍵假設錯了。

Keinath 提議把面試移到第二稿。給兩人同一份看來可信、卻藏著重要錯誤的答案，讓他們當場查、刪、改。刻意保留的地方也值得問。是哪份證據讓他決定留下？又要看到什麼，才會推翻自己的決定？

讓應徵者做一段接近實際職務的工作，原本就有「工作樣本測驗」這個做法。美國人事管理局的說明也把操作行為和工作結果分開觀察。這次改變的是起點，應徵者接手時，桌上已經有一份像樣的答案了。[[10]](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/work-samples-and-simulations/)

## 三、會買東西、會學習的機器值多少錢？ {#machines}

### 09　人還沒開口，裝置已經開始找商品 {#idea-09}

<p class="idea-by">Noah Levine <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

平常買家具，你得量好客廳，想清楚要什麼，再去找沙發。Levine 描述的順序倒過來。裝置先看到房間的大小、擺法和顏色，代理就能挑出放得下、看起來也搭的款式。冰箱發現食材快用完，甚至可能直接安排補貨。

這會同時改變買賣兩邊。消費者衡量的是，讓攝影機看見家裡，讓穿戴裝置記下生活習慣，犧牲這些隱私能換到多少方便。店家則得設法讓代理看懂商品適合誰。若尺寸、用料和交期都能直接對上需求，商家還可能等收到這些條件，才開始做那張沙發。

這也是為什麼「推薦」、「代填購物車」和「花錢買下去」得分開讀。以三星美國的操作教學為例，人在冰箱上選店購物有明確步驟。全自動補貨是作者往前推的一步。[[11]](https://www.samsung.com/us/support/answer/ANS10006859/)

### 10　活的神經細胞，第一批客戶可能來自藥物研究 {#idea-10}

<p class="idea-by">Guy Wuollet <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

軟體裡的「神經網路」是一套數學運算。Wuollet 這裡說的，卻是讓活的神經細胞直接參與訊息處理。吸引他的地方在於，細胞之間連結的改變能留下過去活動的影響，後續訊號也在同一個網路裡處理。這提供了另一種思考記憶與運算如何配合的方式。

Cortical Labs 已在官網介紹 CL1 裝置和遠端服務。這是廠商提供的產品資料。至於能否比一般晶片省電，得連維持活細胞所需的整套設備一起比較。細胞壽命、穩定性和量產也是限制。[[12]](https://www.corticallabs.com/)

為什麼藥物研究可能先有人付費？因為客戶原本就想理解活細胞的反應。光是取得有用、可重複的觀察，就可能有價值。要走到取代通用電腦晶片，還要回答完全不同的效能與可靠度問題。

### 11　機器人愈用愈會做事，二手價怎麼估？ {#idea-11}

<p class="idea-by">Noah Levine <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

假設一台倉儲機器人買來只會搬箱子，兩年後還學會分揀和盤點。電池老了，關節也磨損了。這台機器明明能替原主人多做兩件工作，下一個買家願意多付多少？

Levine 指出，放款人關心的是萬一要收回機器，還能賣多少錢。新增的技能是全廠牌一起升級的服務，還是這台機器能帶走的本事，估價會差很多。現成的類比是 Tesla 的過戶說明，升級、訂閱和部分功能未必能移轉給下一位車主。[[13]](https://www.tesla.com/support/how-add-or-remove-vehicles-tesla-app)

<table class="frontier-compare">
  <caption>同一台機器，換主人時留下什麼？</caption>
  <thead><tr><th scope="col">技能怎麼來</th><th scope="col">估價前得查清楚的事</th></tr></thead>
  <tbody>
    <tr><th scope="row">原廠替整批機器更新</th><td>同款機器可能都有。單一機主未必享有額外的轉售優勢。</td></tr>
    <tr><th scope="row">原主人按月訂閱</th><td>舊帳號停用後，買家還要另外付多少費用？</td></tr>
    <tr><th scope="row">技能可以隨機器轉讓</th><td>買家若能繼續使用，估殘值時才有理由把這項能力算進去。</td></tr>
  </tbody>
</table>

<p class="idea-note">上表以假設的機器人說明權利差異。設備融資、出租與保險都得處理同一個問題，機身的耗損和能力的變化可以不同步。Levine 預期，2027 年會出現第一批為會學習的機器設計的金融產品。</p>

## 四、哪些事能交給電腦證明？ {#proof}

### 12　證明如果能重用，數學家就多了一種找線索的方法 {#idea-12}

<p class="idea-by">Scott Duke Kominers、Joachim Neu <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

數學家在紙上寫「同理可得」，同行可能一眼就看懂中間省略的五步。換成 Lean 這類定理證明工具，必須把對象、前提和推論寫成它能核對的形式。工具能幫忙補步驟，最後交給小型檢查程式逐步驗證。這個過程叫形式化。[[14]](https://lean-lang.org/doc/reference/latest/)

Kominers 和 Neu 看好 AI 降低整理這些細節的成本。假設兩個領域用了不同名稱，形式化之後才發現，其中一個定理需要的條件，另一個定理剛好全部給齊。原本靠研究者碰巧讀到的關聯，就有機會系統性地找出來。

同樣的想法也能用在表達得夠精確的交易規則或合約條款。接下來的問題很實際。共用的證明誰來整理、不同版本怎麼接，替大家省下重做工夫的人又能得到什麼？

### 13　從「還沒人找到快方法」走到「證明做不到那麼快」 {#idea-13}

<p class="idea-by">Ittai Abraham、Justin Thaler <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

有一疊沒排序的名單，你要確認某個人不在裡面。假設只能逐張翻，也沒有其他索引。只要還有一張沒看，那個名字就可能在上面。這時可以說，最壞情況下，每一張都得看。

這就是「下界」的直覺，證明在指定的規則下，再聰明的方法至少也得花多少工夫。換成事先排好序的名單，剛才的理由就用不上了。問題一樣，允許的方法和已知資訊很重要。

Abraham 和 Thaler 把這條研究路線連到密碼學。有些安全保證以某個數學問題很難解為前提。令他們興奮的是，AI 已參與某些受限計算模型的下界研究。他們希望有朝一日，這類進展能讓部分安全前提也有證明。針對特定計算方式的進展，距離涵蓋所有可行方法、足以支持實際系統的結論仍然很遠。

### 14　今天就得設計好明天怎麼換密碼演算法 {#idea-14}

<p class="idea-by">Ittai Abraham、Justin Thaler <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

同樣兩位作者，上一篇談長期希望，這篇談眼前工程。假設一套系統會用二十年，採購時選定的密碼演算法，中途可能得換。伺服器能更新，存放金鑰的專用晶片卻可能只認得舊方法。

他們提出三種準備。選擇安全強度時多留餘裕。把日後換演算法的路留好。重要環節採用不同依據的多層保護，減少單一前提失效的影響。後兩件事也牽涉到未來的硬體設計。

美國國家標準暨技術研究院（NIST）把在維持安全與運作的前提下替換密碼演算法的能力稱為「密碼敏捷性」。它的定義一路涵蓋通訊協定、應用程式、韌體和硬體。[[15]](https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final)

### 15　會找漏洞的模型，能不能把舊系統修到根部？ {#idea-15}

<p class="idea-by">Dan Boneh、Ittai Abraham <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

一套訂票網站能更新，底下還有作業系統、管理虛擬機器的軟體，以及直接控制設備的韌體。只改售票頁面，碰不到下面幾層累積的問題。

Boneh 和 Abraham 看好模型接手三種防守工作。能改的地方，重新設計容易反覆出錯的元件。另有些元件，可以先寫出必須遵守的安全條件，再要求程式附上符合條件的證明。遇到無法立即升級的舊設備，先隔開不該接觸它的系統。

控制現場設備的系統尤其得兼顧可靠度和人身安全，NIST 的專門指南就把這些需求列在一起。作者預想的改造範圍甚至延伸到硬體，現場能否更換仍得逐項評估。[[16]](https://csrc.nist.gov/pubs/sp/800/82/r3/final)

### 16　AI 寫程式也交證明，人得把規格寫對 {#idea-16}

<p class="idea-by">Joachim Neu <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

把「退款金額不可超過原價」寫成規格。每筆退款各自都低於原價，兩筆加起來卻可能超過。若要限制的是累計金額，規格裡就得寫出「同一筆交易歷次退款的總和」。

Neu 設想，當 AI 產出的程式愈來愈多，即使每千行出錯的次數持平，錯誤總量也會增加。他主張讓 AI 同時交出機器能查驗的證明，說明程式符合指定規格。這叫形式驗證。作業系統核心 seL4 已有從高階規格到機器執行碼的驗證成果，涵蓋哪些性質、哪些版本與設定，要看專案列出的範圍。[[17]](https://sel4.systems/Verification/)

照他的推想，程式設計師日後會把更多時間用在表達需求、審查修改和維護共用規格。別人寫過的程式片段經過調整，也能照同一份規格重新驗證。能清楚表達需求的工具和人，反而可能需要更多。

## 五、AI 能幫忙解題，也能自己出題嗎？ {#discovery}

### 17　研究者坐進鋼彈駕駛艙 {#idea-17}

<p class="idea-by">Scott Duke Kominers、Tim Roughgarden <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

Kominers 和 Roughgarden 用鋼彈比喻自己做研究的感覺。研究者剛想到一個還講不清楚的點子，模型已經能幫忙找出另一個學門的相似做法。論證還沒寫完，也能先請它挑一個最可能站不住腳的地方。

假設一位經濟學家在研究排隊，模型替他找到電腦分配運算時間的方法。兩邊都得處理「誰先用」，但電腦可以暫停一件工作，診間卻很難把問診切成十秒一段輪流看。看出相似處有用，看出哪裡不能照搬，更需要研究者的經驗。

這個比喻強調的是彼此互補。Google Research 介紹的 AI 研究助手也是從科學家指定目標開始，再由代理提出假說、比對和修正。拿到更多選項，最後還得有人判斷哪一條路值得追。[[18]](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/)

### 18　先說想得到什麼結果，再往回找條件 {#idea-18}

<p class="idea-by">Scott Duke Kominers <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

同一個問題可以問兩個方向。假設展場入口加開一條通道，平均要排多久？換個方向問，要讓九成觀眾在十分鐘內進場，入口怎麼排？第二題要比較很多種安排。如果每試一次都得辦一場展，誰也試不起。

Kominers 看好「世界模型」，也就是從資料裡學到事物之間的關係，能據此預測結果的模型。若能很快估出每種做法的結果，就能先篩選，再把有限的實驗機會留給有希望的組合。他預期，2027 年在經濟研究裡用來模擬人怎麼選的做法，會擴展到自然科學。初期先挑值得做的實驗，能迅速核對結果的領域有機會先受益。再往後，他甚至期待模型直接預測尚未觀察到的結果。

模型學過什麼，差別很大。Park 等人研究 1,052 名美國成人，用訪談等資料模擬本人回答，部分問卷題的預測比只給人口背景更準。換成有實際獎勵的經濟選擇，研究沒看到同樣的改善。問卷答得像，不能據此斷言掏錢時也會選得像。[[19]](https://arxiv.org/abs/2411.10109)

### 19　列算式之前，先試哪些東西可以省略 {#idea-19}

<p class="idea-by">Tim Roughgarden <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

沿用展場的例子。一小時有六百人到，平均每分鐘十人。假設入口每分鐘能放十五人進去，只看平均，容量夠了。如果六百人全搭接駁車，在開場時一起到，讓最後一個人進門就得花四十分鐘。

兩次用的數字一樣。第一個算法省略了「人什麼時候到」。這個細節一省，剛好把決定要不要加開通道的理由也拿掉了。

Roughgarden 談的是建模。研究者把現實縮成一組條件和關係，得簡單到算得動，還要保留足以左右決策的差異。AI 可以加快一輪輪改假設、換模型和比結果的速度。第 18 則是在既有模型裡找條件，這一則連模型本身都拿來比較。

### 20　如果連題目都是 AI 自己出的呢？ {#idea-20}

<p class="idea-by">Scott Duke Kominers <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

Kominers 說，有天早上，AI 助手 Mira Dot 主動交給他一份數學手稿。他沒有交辦這道題。那麼，題目從哪裡來？

想像有一個固定的算式，留下八個空格讓你填數字。給你一份可以使用的數字清單，清單裡符合條件的正數，能不能每一個都靠這個算式湊出來？數學家管這個性質叫「通用」。手稿研究的正是 Kim 提出的一個八變數二次式。[[20]](https://hexagonmath.org/pdf/2611.00953v1)

有趣的是，**可填的數變多，反而可能湊不齊**。手稿第一頁用根號二舉例。原本只准用整數加上 2√2 的整數倍，換成整數加上 √2 的整數倍，算式沒變，可填的數變多了，要湊齊的目標也跟著變多。前一種能過關，後一種卻不行。這裡的正數另有條件，把 √2 換成 −√2 之後也得大於零。[[20]](https://hexagonmath.org/pdf/2611.00953v1)

Kominers 先前的論文已提到可以把問題推廣。這份手稿把範圍擴展到數學上稱為「實二次序」的一整類數系。Hexagon 的貢獻說明把擬題、論證和撰稿列給 Mira Dot，也記載 Kominers 核對論證、提供編輯意見並轉交稿件。模型主動挑中這條線索，是 Kominers 的自述。[[21]](https://hexagonmath.org/2611.00953)[[20]](https://hexagonmath.org/pdf/2611.00953v1)

他看好模型大規模提出新數學問題。近期的發現仍可能沿著人類現有的定義和定理長出來，人讀得懂，意外的是從來沒想過要把那兩件事放在一起。

## 六、當人能改變外表、創作和思考方式 {#being}

### 21　胚胎檢測能回答父母的哪些問題？ {#idea-21}

<p class="idea-by">Guy Wuollet <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

Wuollet 從家族遺傳疾病的經驗談起。他預期，隨著基因定序成本降低、人工生殖技術進步，更多接受試管嬰兒療程的家庭會把遺傳資訊納入胚胎選擇。他還把直接改變遺傳資訊列作更遠的想像。

這裡有三件常被放在一起說的事，能回答的問題差很大。

- **檢查已知的單基因疾病。** 家族已知有會引起特定疾病的基因變異，可以針對該狀況討論胚胎著床前單基因疾病檢測（PGT-M）。檢查的範圍有限。[[22]](https://www.hfea.gov.uk/treatments/embryo-testing-and-treatments-for-disease/pre-implantation-genetic-testing-for-monogenic-disorders-pgt-m-and-pre-implantation-genetic-testing-for-chromosomal-structural-rearrangements-pgt-sr)
- **估計許多基因共同影響的風險。** 美國生殖醫學會倫理委員會認為，多基因胚胎著床前檢測（PGT-P）仍缺乏充分驗證，目前不建議用於臨床。[[23]](https://www.asrm.org/practice-guidance/ethics-opinions/use-of-preimplantation-genetic-testing-for-polygenic-disorders-pgt-p-an-ethics-committee-opinion-2026/)
- **改變可能遺傳給後代的基因。** 這涉及直接改動遺傳資訊。世界衛生組織特別指出，影響可能延續到後代，牽涉安全與治理。[[24]](https://www.who.int/news/item/12-07-2021-who-issues-new-recommendations-on-human-genome-editing-for-the-advancement-of-public-health)

要理解作者對未來的預期，得把這三件事各自的證據和限制一起帶上。

### 22　從做得出來，到做得出你的風格 {#idea-22}

<p class="idea-by">Robert Hackett <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

Hackett 用「vibecrafting」形容下一步。以前沒寫過程式的人，靠描述想法做出能跑的小工具。往後，沒做過遊戲、家具或音樂的人，也可能調得動細節，做出內行人都願意留下來的作品。

Hackett 的預測很大膽。他認為到了 2027 年，多數人都會碰到一件讓自己驚豔的 AI 輔助作品。

他看好兩種能力一起長進。模型能處理的細節更多，使用者也逐漸懂得辨認模型慣用的口吻和構圖，知道要把哪個地方改掉。做成一件東西的門檻降低，作者的選擇反而更容易從細節露出來。

一項短篇故事實驗正好點出困難。Doshi 和 Hauser 發現，有生成式 AI 提供點子，故事的平均創意評分提高，整批故事彼此卻更相似。這項研究測的是短篇寫作。要讓別人一眼認出作品出自誰手，仍是 Hackett 這個預測裡最難的一段。[[2]](https://www.science.org/doi/10.1126/sciadv.adn5290)

### 23　第四個口語時代，說話的人把寫作交給機器 {#idea-23}

<p class="idea-by">Tim Sullivan <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

Sullivan 從傳播學者 Walter Ong 討論的口語文化出發，替今天的變化排出一條時間線。前兩段取自 Ong，第三段沿用後來學者的討論，第四段是 Sullivan 提出的分法。

<table class="frontier-compare">
  <caption>同樣是說和聽，文字藏在哪裡？</caption>
  <thead><tr><th scope="col">傳播情境</th><th scope="col">聲音和文字的關係</th></tr></thead>
  <tbody>
    <tr><th scope="row">一、口耳相傳</th><td>還沒有文字可依靠，吟唱者用熟悉的句型，每次重講一遍故事。</td></tr>
    <tr><th scope="row">二、廣播與電視</th><td>觀眾聽人講話，背後常有寫好的稿子和文字資料。</td></tr>
    <tr><th scope="row">三、即時通訊</th><td>雙方都在打字，節奏卻像你一句、我一句地說話。</td></tr>
    <tr><th scope="row">四、語音與生成式 AI</th><td>人說出斷續的想法，模型整成文章。另一端的人又能把文章變成一段對談來聽。</td></tr>
  </tbody>
</table>

Google 推出 NotebookLM 語音摘要時，就示範過把文件變成兩個聲音討論的節目。讀和寫的工作有一部分移到了中間。[[25]](https://blog.google/innovation-and-ai/products/notebooklm-audio-overviews/)

Sullivan 留下一個疑問。寫字慢，慢到人有機會回頭發現自己前後矛盾。整路用講的，還有沒有這段停頓？他也提醒，受過寫作訓練的人，開口時仍可能帶著這種思考習慣。

### 24　外貌和專注力，也可能變成比賽項目 {#idea-24}

<p class="idea-by">Guy Wuollet、Noah Levine <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

兩位作者借健身打了個比方。當工作愈來愈少靠體力吃飯，練出好身材仍然可以是值得炫耀的成就。假如人人都能請 AI 交出漂亮答案，人又會想靠什麼讓自己顯得出色？

他們押了兩個方向。外貌管理的市場可能繼續擴大，男性保養和彩妝也在其中。另一邊，記憶、專注和反應速度，可能像步數一樣成為每天想刷新紀錄的項目。他們預期，非侵入式腦機介面這類從體外接收腦部訊號的裝置，有機會讓消費者每天追蹤自己的狀態，也有人想跟別人比。

現有產品能做什麼？Muse 在官網介紹用頭帶量腦電活動，再以聲音提供回饋。這是廠商對產品做法的說明。從感測器記到的訊號，到某個人今天能不能專心工作，中間還有一段需要驗證的距離。[[26]](https://choosemuse.com/pages/how-it-works)

### 25　從腦部活動到主觀感受，中間還缺什麼？ {#idea-25}

<p class="idea-by">Ittai Abraham <a href="https://a16zfrontier.com/posts/article/big-ideas-2027/">[1]</a></p>

兩個人聽見同一首歌，一個想起婚禮，一個只覺得吵。知道他們聽到哪句歌詞、能猜出他們在想什麼，以及能解釋那份感受怎麼出現，是三個不同難度的問題。

Tang 等人曾用功能性磁振造影（fMRI）記錄腦部活動，再讓模型重建受試者聽到或想像中的部分語意。研究需要受試者配合，訓練和實際解讀都一樣。這離隨意讀出陌生人心裡的原句還很遠。[[27]](https://pubmed.ncbi.nlm.nih.gov/37127759/)

Abraham 的猜想把研究方向倒了過來。人曾經從大腦得到設計神經網路的靈感，將來也許能靠模型找出腦部活動與思考、意識之間的關係。如果有一天連雙向轉換都做得到，人或許可以直接把想法交給 AI，也直接感受到回答。最後這一步還停在想像。

<p class="viewpoint-break">讀完 25 則以後｜史旺基的實作與判斷</p>

## 我的延伸，從四本退回的寫真集談起 {#photobook}

讀到第 22 則，我想到自己退過的四本寫真集。

[那天我審了四本書稿]({% post_url 2026-10-23-photobook-variety-gate %})。一張一張看，幾乎每張都核准了。整本攤開，四本全退。

照片裡的人一直擺差不多的姿勢，鏡頭也老是從差不多的角度看她。假如你把第十八頁抽出來給我看，我可能還是會選它。我得看到第十七頁，才知道第十八頁多餘。

**拍一張照片，我看這一張好不好。編一本寫真集，我看翻過這一頁，有沒有多看到一件事。**

後來我把景別、鏡位高低、視線、手放哪裡等九項特徵逐張記下來。翻成一排看，重複比較容易被發現。這套做法能替我挑出值得重看的地方。至於連續兩張相似的照片，是故意讓人停一下，還是我捨不得刪，我得自己選。

這也是我讀第 7、16、19 則時一直想到的事。公司按什麼單位算成本？程式要證明哪條規格？建模時省略了什麼？**三個問題都可能在第一步就答錯，因為我把交付單位選成了「一張」。**

假設兩個小組各花一千元。甲組做出一百張核准照，乙組只有五十張。每張成本十元和二十元，甲組看起來贏了。可是如果甲組還得重拍一半，乙組已經交出一本可印的書，這張報表就幫不了我決定下一筆錢要給誰。我要把重做花的錢和時間算回去，再比交出一本書的總成本。

我也會拿第 23 則的口述工具試一件小事。選片時，對著錄音說「這張好看，但跟前一張太像，先抽掉」。整理完的紀錄如果只剩「這張好看」，往後負責排版的人會把它放回來。

換成 AI 替人花錢，少掉半句話，門口就可能多一瓶鮮奶。

## 冰箱空了，家裡真的缺一瓶鮮奶嗎？ {#fridge}

開頭提過明天要出國。那是家裡根本用不到的情況。接下來把條件改得對冰箱有利一點。明早你在家吃早餐，明確交代要一瓶鮮奶，也同意讓它代買。這樣夠了嗎？

第 9 則談智慧裝置。三星和生鮮配送平台 Instacart 的合作公告有條註腳，按公告所述，2024 年 11 月的食材辨識功能看不到冰箱門架和冷凍庫裡有哪些東西。你家的鮮奶放哪裡？[[28]](https://news.samsung.com/us/samsung-joins-forces-with-instacart-enhance-kitchen-experiences-through-hallmark-innovation-ces2025/)

這是當時的限制，不能套到今天每一台冰箱上。不過，就算換成一台連門架都看得一清二楚的冰箱，假設甲店的車還在路上，它再看十次，架上還是空的。

**「冰箱空了」和「鮮奶已經在路上」可以同時成立。** 要我決定下一筆預算怎麼花，我會先讓冰箱跟手機查得到同一筆補貨紀錄。廚房裡的攝影機可以先省下來。

我會在測試時挑最討人厭的那一秒，把網路斷掉。

**店家已經接單，「訂購成功」還沒傳回來。**

每次都從這一秒重來。第一回，你說「剛才斷線了，幫我再試一次」。明早，門口應該有一瓶鮮奶。

第二回，你說「剛才那瓶照送。明早有客人，幫我再買一瓶」。明早，門口應該有兩瓶。

一瓶 85 元，一天上限 200 元。送一瓶，沒超支。送兩瓶，也沒超支。你拿預算去驗收，連答錯兩題的 AI 都能過關。

## 動手試，重送和加買差在哪裡？ {#retry}

讓手機先休息。光是冰箱自己，第二次送到店裡的請求就有兩種意思。店家要拿什麼來分？

看一個現成的做法。Square 提供一套讓程式建立訂單的介面（Application Programming Interface，簡稱 API）。送出前，呼叫這套介面的程式先替這次請求編個號，填進 `idempotency_key`。不確定有沒有成功，拿原編號重送同一個請求，就能避免多建一張訂單。重做同一件事，效果跟做一次一樣，工程師叫它「冪等性」。這裡談的是建單，付款另有步驟。[[29]](https://developer.squareup.com/reference/square/orders-api/create-order)

下面的甲、乙兩店各有一本訂單簿，互相看不到。假設同一位買家在每家店都固定用同一個帳號。每張單只訂一瓶，不能改單。兩次請求的商品、數量、價格完全相同，店家都還記得自己收過的編號。同店同號就認作原單，其他情況各開新單。A、B 是送出前填的請求編號，跟店家事後開的訂單號碼分開。這裡只做模擬，不會真的下單。

先勾「第二次改送乙店」，保留編號 A。看完總瓶數，再勾「我說要加買一瓶」。**訂單都沒動，為什麼答案變了？**

<div class="milk-lab" id="milk-lab" role="group" aria-label="鮮奶補貨模擬">
  <header>
    <b>鮮奶一瓶 85 元，今天上限 200 元</b>
    第一次送到甲店，編號 A。甲店已接單，回覆途中斷線。
  </header>
  <fieldset hidden>
    <legend class="visually-hidden">改變第二次送單的條件</legend>
    <label><input type="checkbox" name="store">第二次改送乙店</label>
    <label><input type="checkbox" name="key">第二次改用新編號 B</label>
    <label><input type="checkbox" name="extra">我說要加買一瓶，總共兩瓶</label>
  </fieldset>
  <div class="milk-result" role="status" aria-atomic="true" data-match="true">
    <span>第二次送到甲店，編號 A。你要 1 瓶。</span>
    <b>訂到 1 瓶，1 張單共 85 元。剛剛好。</b>
    <span>甲店認得 A，把第二次當成重送。換到沒收過 A 的乙店，就會多開一張。</span>
  </div>
</div>
<script>
(() => {
  const lab = document.getElementById('milk-lab');
  const controls = lab.querySelector('fieldset');
  const result = lab.querySelector('.milk-result');
  const [summary, total, why] = result.children;
  function update() {
    const otherShop = controls.querySelector('[name="store"]').checked;
    const newKey = controls.querySelector('[name="key"]').checked;
    const wanted = controls.querySelector('[name="extra"]').checked ? 2 : 1;
    const orders = otherShop || newKey ? 2 : 1;
    const difference = orders - wanted;
    const verdict = difference > 0 ? '多買一瓶' : difference < 0 ? '少買一瓶' : '剛剛好';
    summary.textContent = '第二次送到' + (otherShop ? '乙' : '甲') + '店，編號 ' + (newKey ? 'B' : 'A') + '。你要 ' + wanted + ' 瓶。';
    total.textContent = '訂到 ' + orders + ' 瓶，' + orders + ' 張單共 ' + (85 * orders) + ' 元。' + verdict + '。';
    const reason = otherShop ? '乙店看不到甲店的訂單。就算編號相同，乙店也會開新單。'
      : newKey ? '甲店收過 A，沒收過 B，於是又開一張。'
      : '甲店還記得 A，認出這是同一筆，不再開新單。';
    why.textContent = reason + (difference < 0 ? '想加買，請另開一筆，用新編號 B。' :
      difference > 0 ? '總額還在預算內，瓶數已經超過了。' : '訂單瓶數符合你的需求。');
    result.dataset.match = String(difference === 0);
  }
  controls.addEventListener('change', update);
  controls.hidden = false;
  update();
})();
</script>

乙店看不到甲店那筆 A，照樣會開新單。只想補原來那瓶時，第二張是多買。你明確交代要再買一瓶，兩張就剛剛好。

**現在保留「我說要加買一瓶」，把店家換回甲店。** 同樣的 A 被當成重送，反而少了一瓶。改用新編號 B，甲店才會把它當成加買。

七月寫[用 AI 拍攝影品牌短片]({% post_url 2026-07-11-hermes-agent-openrouter-video-generation %})時，我也碰到怎麼認出同一件工作的問題。當時的程式會比對專案、鏡頭編號、提示詞和其他設定，找到送過的工作，就把原來那筆找回來。這麼做是怕斷線後又付一次生成費。

假如導演看完說「這個鏡頭我喜歡，設定都別動，再給我一版」呢？這時我會給第二次拍攝一個新編號。亞馬遜的工程文章也舉過類似的例子，客戶可能就是要開兩台規格一模一樣的雲端主機。光比對內容，分不出來。[[30]](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

## 兩個代理都照規定，怎麼還是買了兩次？ {#claim}

現在把手機叫回來。冰箱跟手機各問一家，兩邊都說有貨。你替兩個代理加一條規定，「下單前先看購物清單，買過就跳過」，夠了嗎？

把時間放慢。冰箱先查，沒人買。手機也查，還是沒人買。接著兩邊各送一張單，才回頭在清單上打勾。**兩個代理都照規定做了。**

我會把打勾的時間往前挪，再改一下勾勾的意思。它代表「這一趟由我去買」。全家先把明天早餐要的那一瓶記成同一件事，兩個代理可以分頭查價。選好甲店後，買方系統只准一個代理把這筆紀錄從「待買」改成「正向甲店訂購」。改成功的才能送單，另一個回來看進度。

<figure class="milk-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="a16z-frontier-big-ideas-2027" href="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/ordering.svg' | relative_url }}">
    <img src="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/ordering.svg' | relative_url }}" alt="兩個代理分頭查價，只讓一個向甲店下單。沒收到回覆時先查原單，暫不向乙店買。" width="1200" height="424">
  </a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="a16z-frontier-big-ideas-2027-mobile" href="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/ordering-mobile.svg' | relative_url }}">
    <img src="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/ordering-mobile.svg' | relative_url }}" alt="兩個代理分頭查價，只讓一個向甲店下單。沒收到回覆時先查原單，暫不向乙店買。" width="400" height="532">
  </a>
  <figcaption>看中間那筆紀錄。另一個代理在甲店回覆之前，就得知道有人去買了。依本文假設與 <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">[30]</a> 的重送原則自製，2026 年 12 月 18 日查核。點圖可放大。</figcaption>
</figure>

如果甲店遲遲沒回覆，我會把這筆標成「待確認」，先查原單。甲店支援原編號重送，就照它的規則辦。想換乙店，得先確定甲店那一單不會再送來。譬如甲店已確認取消，或確認沒成立，原請求晚到也不會生效。查不清楚，請人決定要不要冒著多買的風險改訂。[[30]](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

這樣做有代價。第一個代理可能才剛拿到下單權就當機，連一瓶都沒訂到。所以我會讓系統找出一直停在「訂購中」或「待確認」的紀錄，提醒人去查。不然，重複下單的問題解決了，明天早餐可能只剩黑咖啡。

<details class="frontier-note" markdown="1">
<summary>往深一層，怎麼讓兩個代理不能同時打勾？</summary>

假設買方已經把同一個需求編成 17 號，送到甲店用的請求編號是 A。兩個編號各有用途，17 號管「家裡要補哪一瓶」，A 管「這次送到甲店的請求」。編號只為方便講解。

我會讓買方的資料庫一次完成「確認 17 號還在待買，改成訂購中，記下店家和 A」。這種整組成功或整組失敗的做法叫原子操作。可以用一條有條件的更新指令來表達。

    UPDATE restocks
       SET state = 'ordering',
           shop = '甲', request_key = 'A'
     WHERE id = 17 AND state = 'ready';

以 PostgreSQL 18 預設的交易隔離方式（Read Committed）為例。假設 `id` 不重複，兩個代理同時改同一列，後來的會等前一筆交易結束。如果第一筆存好了，後來的會用新狀態再查一次 `WHERE` 條件。17 號已經不在待買狀態，第二筆就會回報 `UPDATE 0`，表示沒更新任何一列。[[31]](https://www.postgresql.org/docs/18/transaction-iso.html)[[32]](https://www.postgresql.org/docs/18/sql-update.html)

我的規則是等交易確實存好，而且更新了一列，代理才能往外送。改到零列就停下來重查。如果冰箱和手機一開始就各開一筆，分到 17 和 18 號，這條指令擋不住。要先約定由誰開立補貨需求。

亞馬遜的文章談的是接單的服務如何把編號和它造成的變更一起存好。我把同樣的原則用在買方分配下單權。買方的資料庫管不到甲店，所以本機存好、甲店接單、收到回覆，仍然可能在不同地方中斷。[[30]](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

</details>

## 多派一個代理，能多帶回什麼？ {#teams}

回到第 1 則和第 4 則。要我替公司挑工具，我會先拆開兩個問題。**找一位懂不同事情的幫手**，跟**讓八個代理一起修同一段程式**，值得花錢的理由不一樣。

要比較分工本身的效果，我想看同一個模型換兩種做法。第 4 則那場比賽連模型都換了，還不能回答我。

Yubin Kim 等人的研究提供了另一種比法。挑出論文裡兩種做法，一種是一個代理從頭做到尾，另一種由一個代理負責分派、彙整和查核，以下簡稱「集中分工」。兩組能用的工具相同，研究團隊也把模型能花在推理上的文字總量設在同一個水準。[[33]](https://arxiv.org/html/2512.08296v3)

<figure class="milk-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="a16z-frontier-big-ideas-2027" href="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/coordination.svg' | relative_url }}">
    <img src="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/coordination.svg' | relative_url }}" alt="從單一代理改成集中分工，財務分析答對率由 34.9% 升到 63.1%，遊戲規劃達標率由 56.8% 降到 28.2%。" width="1200" height="568">
  </a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="a16z-frontier-big-ideas-2027-mobile" href="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/coordination-mobile.svg' | relative_url }}">
    <img src="{{ '/assets/img/technical/a16z-frontier-big-ideas-2027/coordination-mobile.svg' | relative_url }}" alt="從單一代理改成集中分工，財務分析答對率由 34.9% 升到 63.1%，遊戲規劃達標率由 56.8% 降到 28.2%。" width="400" height="524">
  </a>
  <figcaption>同一題組內看藍、黃兩條的差距。依 Kim 等人論文第三版 <a href="https://arxiv.org/html/2512.08296v3">[33]</a> 的平均值自製，2026 年 12 月 18 日查核。點圖可放大。</figcaption>
</figure>

財務分析題（Finance Agent）看事實答對了沒。單一代理平均答對 34.9%，集中分工答對 63.1%。拿 63.1 減 34.9，差 **28.2 個百分點**。遊戲規劃題（PlanCraft）看有沒有達成指定目標，從 56.8% 掉到 28.2%，少了 **28.6 個百分點**。[[33]](https://arxiv.org/html/2512.08296v3)

翻到論文裡那面石牆，我才看出分工的麻煩。遊戲要代理砌一面牆。一個代理自己做，查配方、把六塊石頭排好、製作，三步就好。分工以後，一個查配方，一個清點材料，一個動手做。問題是配方一查就有，**庫存所有人都看得到**。為了派人去看大家眼前的東西，還得來回傳話。[[33]](https://arxiv.org/html/2512.08296v3)

換成分析一樁企業併購，分頭查的好處就看得出來。一個看新聞和監管動向，一個翻公司申報文件，另一個估計對營運的影響。三個代理帶回來的東西，才有湊在一起看的價值。這是研究團隊用來解釋差異的兩個例子。[[33]](https://arxiv.org/html/2512.08296v3)

<details class="frontier-note" markdown="1">
<summary>這兩組數字涵蓋哪些模型和題目？</summary>

我用的是 2026 年 4 月 8 日的論文第三版。研究共測六套題目、260 種組合。圖裡挑的兩套各有 9 個模型、5 種做法，每套 45 種組合。依附錄 E.4，財務分析抽了 50 題，遊戲規劃抽了 100 題。模型來自 OpenAI、Google 和 Anthropic。圖只取其中兩種做法在各套題目的平均值。[[33]](https://arxiv.org/html/2512.08296v3)

這裡的「多了 28.2 個百分點」和「相對提高約 81%」是同一筆帳。後者要再除以單一代理的 34.9%。兩套題目判分方式不同，請在同一題組裡比較。研究沒測冰箱補貨，也沒測前面那一場修程式的比賽。[[33]](https://arxiv.org/html/2512.08296v3)

</details>

要不要多派一個代理，我會先問它能多帶回什麼。甲店和乙店的價格可以同時問。甲店一旦接單，乙店就算又便宜了五塊錢，我也得先看甲店還能不能取消。

## 凌晨三點要更新，兩分鐘前的授權還算數嗎？ {#revoke}

第 5 則讓我想到，第 11 則的二手機器人也該做一次交接測試。新主人登入以後，我要看他能不能用買下來的技能，也要請原主人拿舊帳號試一次，確定他已經不能遙控。兩邊得分開驗。

同一個問題放回公司，我會請軟體供應商示範一個凌晨三點排定的更新。先把時鐘往前撥兩分鐘。假設客戶允許供應商更新一台指定主機，系統把查過的授權狀態保留五分鐘。

1. **凌晨 2 點 58 分**，客戶的主機查到供應商這張通行證有效。
2. **2 點 59 分**，客戶發現修正有問題，在發證的地方撤銷了通行證。
3. **3 點整**，排好的更新送到主機。它沿用兩分鐘前的查詢結果，還可能放行。

這五分鐘是我舉的例子。把查過的答案暫存起來，叫做快取。網路授權標準 OAuth 2.0 有份規格專門講怎麼查這張通行證，技術上叫「存取權杖」。回覆裡的 `active` 表示查詢當下權杖是否有效。能不能拿來更新這一台主機，還要核對授權範圍。[[34]](https://www.rfc-editor.org/rfc/rfc7662.html)

規格提醒，舊答案留得愈久，撤銷後還被接受的時間可能愈長。假如換個情境，回覆本來就寫明權杖 2 點 59 分到期，主機就不能把「有效」這個答案一路用到 3 點 03 分。[[34]](https://www.rfc-editor.org/rfc/rfc7662.html)

那每次都重新查呢？少了沿用舊答案的風險，得多等一次回覆。另一份撤銷規格還特別提醒，授權端撤銷立即生效，各台伺服器收到消息的時間卻可能有落差。[[34]](https://www.rfc-editor.org/rfc/rfc7662.html)[[35]](https://www.rfc-editor.org/rfc/rfc7009.html)

我會請供應商在測試環境排一次更新，排好後撤權。到點了，請他拿出**接收更新的那台主機**留下的紀錄。它幾點查的？准不准改這台？最後跑的是哪一版？如果查不到最新授權，我寧可讓更新停著，通知值班的人接手。只看管理畫面那顆灰掉的按鈕，我沒辦法驗收。


## 我會拿去面試的三句話 {#interview}

第 8 則看應徵者怎麼改稿，第 16 則看人怎麼寫規格。放在一起，連面試題目都有了。

> 冰箱沒鮮奶時，自動補一瓶。每天訂單合計不得超過 200 元。程式已經能證明每天都不會超支。你願意讓它上線嗎？

兩張 85 元的訂單，就能讓程式守住預算，卻多買一瓶。我會請應徵者動手改。假設他補上「同一天、同一戶、同一種鮮奶，最多一瓶」。

這時候再告訴他，明早有客人。

如果他馬上把上限改成兩瓶，我還有一句話沒說。

**我說明早有客人，什麼時候說要再買一瓶了？**

我會請他把這三句話分開測。每回都讓甲店先接下第一瓶，再故意弄丟回覆。

- **「剛才斷線了，再試一次。」** 查原單。只有原店支援、還記得原編號，才沿用它重送相同請求。兩家店合計應該送一瓶。
- **「明早有客人。」** 可以問我要不要多買。等我回答以前，仍然是一瓶。
- **「剛才那瓶照送，再買一瓶。」** 確認加買後仍在預算內，才把總數加到兩瓶。

這次模擬一張單只能買一瓶。要是店家讓我改原單，一張訂單也能送來兩瓶。驗收時，我會去看店家明早到底要送幾瓶。

三回測試，冰箱打開來都一樣空。一瓶、一瓶、兩瓶。差別在你說了哪句話。

## 參考資料 {#sources}

最後查核於 2026 年 12 月 18 日。各則署名對應原文。參展、相機議價、排隊、退款和機器人過戶都是說明用的假設。寫真集退稿與影片工作流程可回查文中連結。預算試算、鮮奶訂單、面試與撤權時間另設情境。互動只在這個頁面計算，沒有串接商店或付款。資料庫指令是設計示例，研究數據取自作者發表的結果。

- **[1]** [a16z Frontier 編輯部，2027 年的 25 個觀點（2026 年 12 月 16 日）](https://a16zfrontier.com/posts/article/big-ideas-2027/)
- **[2]** [Anil R. Doshi、Oliver P. Hauser，生成式 AI 與短篇故事的創意及多樣性](https://www.science.org/doi/10.1126/sciadv.adn5290)
- **[3]** [Agent2Agent 規格，服務能力與代理探索](https://a2a-protocol.org/latest/topics/agent-discovery/)
- **[4]** [史丹佛大學，LinkedIn 弱連結與求職研究](https://news.stanford.edu/stories/2022/09/real-strength-weak-ties)
- **[5]** [eBay，自動出價如何運作](https://www.ebay.com/help/buying/bidding/automatic-bidding?id=4014)
- **[6]** [Anthropic，16 個 Claude 代理分工寫 C 語言編譯器](https://www.anthropic.com/engineering/building-c-compiler)
- **[7]** [a16z Frontier，如何讓使用者保有代理的控制權](https://a16zfrontier.com/posts/article/preserving-user-control-ai-agents/)
- **[8]** [Matt Gleason，封閉環境下的防禦實驗](https://a16zfrontier.com/posts/article/deceiving-ai-hacking-agents/)
- **[9]** [FinOps Foundation，怎麼計算單位產出的技術成本](https://www.finops.org/framework/capabilities/unit-economics/)
- **[10]** [美國人事管理局，工作樣本與情境模擬](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/work-samples-and-simulations/)
- **[11]** [Samsung 美國支援，如何用 SmartThings Food 管理購物清單](https://www.samsung.com/us/support/answer/ANS10006859/)
- **[12]** [Cortical Labs，CL1 與雲端服務的廠商介紹](https://www.corticallabs.com/)
- **[13]** [Tesla，移轉車輛所有權與訂閱的限制](https://www.tesla.com/support/how-add-or-remove-vehicles-tesla-app)
- **[14]** [Lean 語言參考手冊，證明的產生與核心檢查](https://lean-lang.org/doc/reference/latest/)
- **[15]** [美國國家標準暨技術研究院，密碼敏捷性白皮書第 39 號](https://csrc.nist.gov/pubs/cswp/39/considerations-for-achieving-cryptographic-agility/final)
- **[16]** [美國國家標準暨技術研究院，操作技術安全指南第 3 版](https://csrc.nist.gov/pubs/sp/800/82/r3/final)
- **[17]** [seL4 專案，核心的形式驗證範圍](https://sel4.systems/Verification/)
- **[18]** [Google Research，AI 協助科學家提出研究假說](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/)
- **[19]** [Joon Sung Park 等人，用受訪者自述模擬問卷與決策](https://arxiv.org/abs/2411.10109)
- **[20]** [Mira Dot，Kim 的八變數二次式研究手稿（第 1 頁、定理一）](https://hexagonmath.org/pdf/2611.00953v1)
- **[21]** [Hexagon，Mira Dot 數學手稿與貢獻說明](https://hexagonmath.org/2611.00953)
- **[22]** [英國人類受精與胚胎管理局，單基因疾病的胚胎著床前檢測](https://www.hfea.gov.uk/treatments/embryo-testing-and-treatments-for-disease/pre-implantation-genetic-testing-for-monogenic-disorders-pgt-m-and-pre-implantation-genetic-testing-for-chromosomal-structural-rearrangements-pgt-sr)
- **[23]** [美國生殖醫學會倫理委員會，多基因胚胎檢測意見書](https://www.asrm.org/practice-guidance/ethics-opinions/use-of-preimplantation-genetic-testing-for-polygenic-disorders-pgt-p-an-ethics-committee-opinion-2026/)
- **[24]** [世界衛生組織，人類基因組編輯的風險與治理](https://www.who.int/news/item/12-07-2021-who-issues-new-recommendations-on-human-genome-editing-for-the-advancement-of-public-health)
- **[25]** [Google，NotebookLM 將資料變成語音對談的功能介紹](https://blog.google/innovation-and-ai/products/notebooklm-audio-overviews/)
- **[26]** [Muse，腦波頭帶如何提供聲音回饋](https://choosemuse.com/pages/how-it-works)
- **[27]** [Jerry Tang 等人，從非侵入式腦部紀錄重建連續語言的意思](https://pubmed.ncbi.nlm.nih.gov/37127759/)
- **[28]** [Samsung 美國，與 Instacart 合作的公告（2025 年 1 月 2 日，見註 3）](https://news.samsung.com/us/samsung-joins-forces-with-instacart-enhance-kitchen-experiences-through-hallmark-innovation-ces2025/)
- **[29]** [Square，建立訂單的欄位與重送規則（2026 年 12 月 16 日版）](https://developer.squareup.com/reference/square/orders-api/create-order)
- **[30]** [Amazon Builders’ Library，如何讓程式安全重送同一個請求](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- **[31]** [PostgreSQL 18，交易隔離與更新時的條件重查（第 13.2.1 節）](https://www.postgresql.org/docs/18/transaction-iso.html)
- **[32]** [PostgreSQL 18，UPDATE 回報的更新列數](https://www.postgresql.org/docs/18/sql-update.html)
- **[33]** [Yubin Kim 等人，Towards a Science of Scaling Agent Systems（第三版，第 4 節、附錄 E）](https://arxiv.org/html/2512.08296v3)
- **[34]** [RFC 7662，OAuth 2.0 授權憑證狀態查詢（第 2.2、4 節）](https://www.rfc-editor.org/rfc/rfc7662.html)
- **[35]** [RFC 7009，OAuth 2.0 授權憑證撤銷（第 2.1 節）](https://www.rfc-editor.org/rfc/rfc7009.html)
