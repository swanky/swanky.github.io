---
title: "AI 幫新人把程式寫完了，下一代資深工程師要從哪裡長出來？讀《Raising Seniors》並逐條查證"
seo_title: "Raising Seniors 解讀：AI 時代怎麼培養資深工程師？Kent Beck 等七人論文重點與證據查核（2026）"
date: 2026-12-16
last_modified_at: 2026-12-21
published: true
categories: [technical]
tags: [工程師培養, 初階工程師, 資深工程師, AI 輔助開發, 刻意練習, Kent Beck, 技術管理]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/raising-seniors-ai-engineer-growth.jpg
cover_alt: "藍色霓虹燈的科技訓練館裡，穿灰色帽 T、掛識別證的新人咬牙舉起一支槓鈴，槓片是一塊塊發光的程式碼方塊；左邊的白色機械手臂停在一旁沒有幫忙，右邊的水手服少女舉手示意它別插手，另一手在槓片下護著"
hero_image: true
cta_context: agentic
related_posts:
  - claude-code-kent-beck-nobody-knows
  - agentic-engineering-mindset
  - claude-code-kent-beck-tdd
description: "AI 讓新人寫得飛快，卻可能少了變資深的練習。讀 Kent Beck 等人的論文，對照 52 人實驗，看怎麼把練習設計回來。"
keywords: Raising Seniors,Kent Beck,初階工程師,資深工程師,刻意練習,AI 輔助開發,技能養成,工程師培養,技術管理,史旺基
---

有個故事，Kent Beck 等七位作者說它「每一代都會重演」：一位資深工程師追一個程式錯誤追了三天，愈追愈確定是編譯器（把程式翻成機器指令的工具）出了錯，還懷念起直接寫機器指令的年代，那時至少知道機器在做什麼。一位初階工程師路過，看了螢幕十秒，問：「你的 if 後面是不是多了一個分號？」[[1]](https://reader.itrevolution.com/library/raising-seniors)

論文用這個故事說明「抽象層眩暈」：資深的人太在意底下那幾層，反而看不見眼前的問題。我讀到的另一層是：整篇想守住的，正是新人那雙沒被習慣綁住的眼睛。

2024 年 6 月，Steve Yegge 寫了〈The Death of the Junior Developer〉（初階開發者之死）。[[2]](https://sourcegraph.com/blog/the-death-of-the-junior-developer) 兩年後，「AI 在新人讀完工作單之前就把函式寫好了，何必再請新人」幾乎成了常識。IT Revolution 2026 年秋季號《Enterprise Technology Leadership Journal》刊出的〈Raising Seniors〉（培養資深工程師），就是七位資深業界人士對這份訃聞的反駁。作者包括 Kent Beck（測試驅動開發、極限編程的推手）、新創顧問 Adam Zimman，以及分別來自 Northrop Grumman、Temporal、Planview、Adobe、Netflix 的五位技術主管與專家。論文免費下載，採 CC BY-NC-SA 4.0 授權。[[1]](https://reader.itrevolution.com/library/raising-seniors)

這篇是我讀完 20 頁論文、打開它引用的資料逐條核對，再加上一份 52 人實驗的整理與判斷。論文頁碼照期刊編號（第 160–179 頁）。**本文資料截點為 2026-12-16（Asia/Taipei）。**

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>論文的主張</strong>：讓人變資深的是判斷力，判斷力來自親手犯錯、被人追問。AI 把這段練習順手拿走了，所以公司要刻意把練習設計回來。</li>
    <li><strong>有實驗撐腰的部分</strong>：Anthropic 的 52 人隨機實驗裡，用 AI 學新程式庫的人，當下測驗平均少了約 15 個百分點，差最多的是除錯題；但只問觀念、要 AI 解釋的人，分數照樣高。</li>
    <li><strong>證據比語氣弱的部分</strong>：論文引的「76% 產品主管」在出處頁面找不到；「犯錯時神經連結最強」沒附出處；「帶人的主管升遷比較快」引的報告，講的其實是被帶的人。</li>
    <li><strong>我的判斷</strong>：方向我同意。重點不在禁不禁 AI，而在把「這個人能不能自己判斷」變成看得見、驗得了的東西，不再只看交了多少功能。</li>
    <li><strong>今天就能用的一句</strong>：別問他交了多少件，問「他現在能做到哪件三個月前做不到的事？」</li>
  </ul>
</div>

<details class="article-glossary">
  <summary><strong>名詞小抄：先認識這幾個詞</strong>（點開）</summary>
  <ul>
    <li><strong>初階／資深工程師（junior／senior）</strong>：職級說法。初階大多照著工作單做事；資深要能自己判斷該做什麼、不該做什麼，並對結果負責。</li>
    <li><strong>代理（agent）</strong>：能自己讀檔案、跑指令、改程式，一步步把任務做完的 AI，不只是聊天回答。</li>
    <li><strong>抽象層</strong>：把底層細節藏起來的一層工具。寫 Python 不用管記憶體位址，就是因為有一層幫你處理了。</li>
    <li><strong>技術債</strong>：為了趕快交付而先不整理的程式，之後每次修改都要多付一點代價，像在付利息。</li>
    <li><strong>LeetCode</strong>：一個演算法題庫網站，很多公司拿上面的題目當面試考題。</li>
    <li><strong>隨機對照實驗</strong>：把受試者隨機分成兩組，只讓一個條件不同（例如能不能用 AI），再比較結果。這樣比較能說是那個條件造成的差別。</li>
    <li><strong>事前驗屍（premortem）</strong>：假設專案已經失敗，倒回去想最可能是哪裡出錯。</li>
    <li><strong>故事點（story point）</strong>：敏捷開發團隊估工作量的單位。拿來算「交了多少」，常被當成績效。</li>
    <li><strong>統計上顯著、p 值</strong>：兩組的差距不太像是運氣造成的。p＝0.01 大致表示：如果兩組其實沒差，碰巧看到這麼大差距的機率約 1%。</li>
  </ul>
</details>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">論文在說什麼</span><ol class="article-toc-items">
      <li><a href="#obituary">讓人變資深的不是程式寫得多</a></li>
      <li><a href="#redefine">資深的新定義：能為多遠的未來負責</a></li>
      <li><a href="#broken-path">舊的養成路徑斷了：產出跑到理解前面</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">拿證據檢查</span><ol class="article-toc-items">
      <li><a href="#evidence">52 人實驗：用 AI 學得比較少，但不是每個人</a></li>
      <li><a href="#fact-check">論文引的數字，我逐條打開查</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">把練習設計回來</span><ol class="article-toc-items">
      <li><a href="#practice">刻意練習：架構演練、程式碼考古、事前驗屍</a></li>
      <li><a href="#futures">功能與未來：讓 AI 當追問的老師</a></li>
      <li><a href="#slingshot">雙向彈弓：新人也在訓練資深</a></li>
      <li><a href="#hiring">面試改看怎麼驗證 AI，不看背了多少題</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">判斷</span><ol class="article-toc-items">
      <li><a href="#limits">這篇論文會在哪裡說過頭</a></li>
      <li><a href="#what-i-do">如果是我帶團隊，會先做這四件事</a></li>
    </ol></li>
  </ol>
</nav>

## 讓人變資深的不是程式寫得多 {#obituary}

論文開頭是一封寫給資深工程師的信，第一個論點就很不客氣：如果你以為自己資深是因為會寫程式，那你早在幾十年前就該被程式產生器取代了。[[1]](https://reader.itrevolution.com/library/raising-seniors)

信裡說，你年輕時熟練的語言大多已經過時，熟練從來不是能站穩的地方。真正留下來的，是你注意過上千次小失敗，那些注意力沉澱成了判斷力。原句是：「The code was just your daily workout equipment.」程式碼只是你每天練身體的器材。（第 160 頁）

用健身房來想就很清楚。舉重的目的不是把一百公斤從地上搬到半空，而是練出肌肉。現在有台機器一秒就能把槓鈴舉起來，搬運效率大躍進；但如果你去健身房是為了練肌肉，這台機器剛好拿走了你需要的那份吃力。

信的第二個論點是「新人在訓練資深」。寫信的人說，他到現在還叫得出那位新人的名字：對方看著他照做多年的流程，直接問為什麼要這樣做。他答不出來，因為誠實的答案是「我們早就不問了」。他說那個問題，比他那一季交出去的任何東西都值錢。（第 160 頁）

所以論文說，請一個新人，是投資一個雙向的回饋迴路：資深把經驗傳下去，讓新人少走冤枉路；新人拒絕接受資深早已默默忍受的東西，逼資深重新想一遍。作者把它叫做「雙向彈弓」（double slingshot），後面會再回來談。信的結論是：AI 不是壞人，真正的危險是你把熟練誤當成價值，停止學習，變成下一層抽象出現時剛好被淘汰的那種專家。（第 161 頁）

## 資深的新定義：能為多遠的未來負責 {#redefine}

論文對 2026 年局勢的描述是一個悖論：寫程式的成本掉到趨近於零，犯錯的代價卻前所未有地高。寫程式（coding）和做工程（engineering）開始分家。（第 162 頁）

我覺得全篇最好用的定義在第 163 頁：

> Seniority is a function of the time horizon one can reliably own.

資深程度，看的是你能可靠地為多長的時間負責。作者的例子是：初階可能為一天的任務負責，資深為一個系統的一年負責。這比年資、會幾種語言都好量，也比較不會被 AI 稀釋，因為 AI 能幫你寫完今天的程式，卻不會替你扛明年的後果。

論文後段還列了資深的五項核心能力（第 168 頁）：系統思考（改一個資料表，看得到下游哪些地方會受影響）、經驗累積出的直覺（知道工具什麼時候不該用）、把模糊需求講清楚、設計讓別人好做事的流程（自動測試、文件、部署管線），以及在「完美」和「完成」之間做取捨的判斷。

論文也認為資深工程師會分化成三種，各有不同的成長路線（第 163 頁）：

- **做功能的人**（feature builders）：擅長理解使用者、快速做出產品，用 AI 縮短從想法到畫面的距離。
- **做平台的人**（platform engineers）：搭好內部開發平台，讓 AI 代理能安全、大規模地跑。
- **設計流程的人**（process engineers）：設計人和 AI 怎麼協作的工作流程、規範與倫理。

作者也說，資深的人會愈來愈像「品味的守門人」：決定什麼叫做好。他們對產品價值的貢獻，有時是交出一個好功能，有時是對一個功能說不，轉去重構既有的系統。至於 2031 年的資深長什麼樣子，作者坦白說不知道，只列出看起來最不怕被自動化的三樣：判斷力、同理心、策略性設計。（第 164 頁）

初階工程師的定義也跟著變了。過去新人是公司的「引擎室」，負責寫單元測試、修版面錯誤、寫 API 文件；這些現在 AI 幾秒就做完。作者主張，把新人只當產出來源，在 2026 年可能不划算，但他們自己也補了一句：AI 支出增加，可能很快改變這筆帳。腳註引的文章，標題就叫〈Tokens Are Now More Expensive Than Juniors〉（token 現在比初階工程師還貴）。比起算帳，作者更想說的是：應該把新人看成「正走在通往智慧路上的學徒」，他的價值在於將來能長出資深需要的判斷力。（第 164 頁）

## 舊的養成路徑斷了：產出跑到理解前面 {#broken-path}

過去新人怎麼變資深？論文描述得很老實：指派工作單、新人寫程式、在大量小錯誤裡反覆受傷，傷疤夠多了就算資深。變數名取得爛，三週後自己除錯時就痛到了；迴圈寫得太慢，系統變慢，只好回頭修。回饋很慢，但教訓刻骨銘心。（第 166–167 頁）

這條路現在斷在第二步。作者舉例：如果新人對著大型語言模型下一句指令，三十秒就拿到一支能讀寫資料、還附測試的小程式，那一次練習算是完成了，學習卻被跳過了。（第 167 頁）

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="raising-seniors-ai-engineer-growth" href="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/broken-path.svg' | relative_url }}"><img width="1200" height="660" src="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/broken-path.svg' | relative_url }}" alt="三條養成路徑。過去：接工作單、自己寫、出錯被追問、留下教訓。現在常見：接工作單、叫 AI 寫、測試通過就交，沒有犯錯也沒有教訓。論文的提案：AI 照樣寫，但另外安排架構演練、程式碼考古、事前驗屍和追問，把教訓刻意設計回來。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="raising-seniors-ai-engineer-growth-mobile" href="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/broken-path-mobile.svg' | relative_url }}"><img width="400" height="1030" decoding="async" src="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/broken-path-mobile.svg' | relative_url }}" alt="三條養成路徑。過去：接工作單、自己寫、出錯被追問、留下教訓。現在常見：接工作單、叫 AI 寫、測試通過就交，沒有犯錯也沒有教訓。論文的提案：AI 照樣寫，但另外安排架構演練、程式碼考古、事前驗屍和追問，把教訓刻意設計回來。" class="img-fluid"></a>
  <figcaption>差別在「出錯、被追問」那一步還在不在。自製示意圖，依據〈Raising Seniors〉第 165–170 頁；查核日 2026-12-16。</figcaption>
</figure>

論文用四個名詞描述這條斷掉的路，每個講的是不同層次的問題：

- **認知空洞**（cognitive void）：產出的程式遠超過寫的人自己的理解。作者特別說，這個空洞正從職涯階梯的上下兩端同時擴大。我的讀法是：資深的人叫 AI 跨進自己不熟的領域時，一樣會掉進去。（第 165 頁）
- **中空的組織**（hollow organization）：借自 Wanderson Lacerda 的說法，頂端有一群資深，中間那層開發者卻愈來愈少，而且從沒真正打好基礎。[[11]](https://medium.com/@w.lacerda/the-hollowing-out-why-the-junior-developer-is-an-endangered-species-and-what-that-means-for-the-f72f9c8242e4) 作者的比喻更重：只追功能速度，等於在「露天開採」未來的資深人才。（第 166 頁）
- **速度錯覺**（velocity illusion）：新人用 AI 飛快交出功能，跳過了挫折的階段。作者認為挫折正是腦袋在提醒「你的理解錯了」，少了它，新人學不會評估自己的作品，AI 一出錯、或錯誤要一路往下追十幾層程式時，就束手無策。（第 169 頁）
- **鸚鵡陷阱**（parrot trap）：AI 能教你說對的話、寫對的程式，甚至替你準備一套聽起來很合理的設計理由，你就以為自己懂了。這種理解經不起追問，也搬不到下一個問題上。（第 169 頁）

速度錯覺和鸚鵡陷阱不一樣。我的讀法是：前者錯在拿交件速度當成長，新人跳過了挫折，主管也容易跟著誤判；後者錯在把說得出口當成懂。兩者疊在一起最麻煩：交件快、解釋也流利，從外面看完全像個進步神速的人。

## 52 人實驗：用 AI 學得比較少，但不是每個人 {#evidence}

論文是觀點文，沒有做實驗。但它擔心的事，2026 年 1 月剛好有人用實驗測過。

Anthropic 研究員計畫的 Judy Hanwen Shen 和 Anthropic 的 Alex Tamkin 找了 52 位工程師，多數是初階，條件是每週至少寫一次 Python、超過一年，而且沒用過 Trio 這套 Python 非同步程式庫（讓程式同時處理多件事的工具，通常在工作上才會學到）。受試者隨機分成兩組，各 26 人，用 Trio 完成兩個小功能，一組旁邊有 AI 助手、一組自己寫，做完立刻考一份測驗。[[3]](https://www.anthropic.com/research/AI-assistance-coding-skills)[[4]](https://arxiv.org/abs/2601.20245)

結果有三個重點：

1. **AI 組考得比較差。** 論文 2026 年 11 月的修訂版寫的是：滿分 27 分的測驗，AI 組平均少了 4.15 分，約 15.4%，統計上顯著（p＝0.01）；扣掉暖身題速度的影響後仍然顯著。[[4]](https://arxiv.org/abs/2601.20245)
2. **AI 組沒有明顯比較快。** 平均快了一點，但差異不顯著。原因是有些人花了很多時間跟 AI 來回：有人光寫提問就花到 11 分鐘，有人問到 15 題。[[3]](https://www.anthropic.com/research/AI-assistance-coding-skills)
3. **差最多的是除錯題。** 讀程式題差最少，除錯題差最多。作者的推測是：自己寫的那組遇到更多 Trio 的錯誤，又得自己解掉，除錯能力就在那時候長出來。[[4]](https://arxiv.org/abs/2601.20245)

這幾乎是〈Raising Seniors〉那句「沒有錯誤，就沒有深層神經連結」的實驗版，只是講得更謹慎，也沒有談神經。

最值得看的是第二層分析。研究員逐一看了 AI 組的螢幕錄影，把大家用 AI 的方式分成六種：

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="raising-seniors-ai-engineer-growth" href="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/ai-learning-patterns.svg' | relative_url }}"><img width="1200" height="700" src="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/ai-learning-patterns.svg' | relative_url }}" alt="Anthropic 52 人實驗裡，AI 組用 AI 的六種方式。測驗平均 24% 到 39% 的三種：全部交給 AI 寫（4 人）、先問一兩題後來全交給 AI（4 人）、反覆叫 AI 幫忙除錯（4 人）。測驗平均 65% 到 86% 的三種：先叫 AI 寫再追問理解（2 人）、要程式也要解釋（3 人）、只問觀念自己寫（7 人）。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="raising-seniors-ai-engineer-growth-mobile" href="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/ai-learning-patterns-mobile.svg' | relative_url }}"><img width="400" height="1040" decoding="async" src="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/ai-learning-patterns-mobile.svg' | relative_url }}" alt="Anthropic 52 人實驗裡，AI 組用 AI 的六種方式。測驗平均 24% 到 39% 的三種：全部交給 AI 寫（4 人）、先問一兩題後來全交給 AI（4 人）、反覆叫 AI 幫忙除錯（4 人）。測驗平均 65% 到 86% 的三種：先叫 AI 寫再追問理解（2 人）、要程式也要解釋（3 人）、只問觀念自己寫（7 人）。" class="img-fluid"></a>
  <figcaption>同樣用 AI，差別在有沒有拿它來確認自己懂不懂。每種只有 2–7 人，只能看方向，作者也說這部分不主張因果。自製圖表，依據 Shen &amp; Tamkin 論文 v3（arXiv 2601.20245）圖 11 與第 6 節；查核日 2026-12-16。</figcaption>
</figure>

「先叫 AI 寫、再追問」和「全部交給 AI」看起來幾乎一樣，研究員也這樣說，唯一的差別是前者會拿 AI 檢查自己懂了沒。前者測驗 65% 以上，後者不到 40%。[[3]](https://www.anthropic.com/research/AI-assistance-coding-skills)

這份實驗也有清楚的邊界：

- 研究員自己寫明：樣本小，而且測的是「剛做完」的理解，不知道會不會影響長期能力；受試者也沒有工作上非學會不可的壓力。
- 受試者是透過群眾外包平台招募的，每人拿 150 美元報酬，任務只有約一小時。[[4]](https://arxiv.org/abs/2601.20245)
- 實驗用的是側欄的聊天助手，不是 Claude Code 這類會自己動手的代理。作者在註腳寫，他們預期代理對技能養成的影響會**更明顯**。[[3]](https://www.anthropic.com/research/AI-assistance-coding-skills)
- 1 月的部落格寫兩組平均是 50% 對 67%；11 月的修訂版註明「修正數值問題」，寫的是 4.15 分、15.4%。兩者對不上，本文以修訂版為準。

所以這份實驗撐住的是一個比論文更窄、也更有用的說法：**在學新東西時，把思考整包交給 AI，當下的理解會變差；拿 AI 來問觀念、要解釋的人，分數沒有明顯變差**（後半句只是相關，人數也少）。

## 論文引的數字，我逐條打開查 {#fact-check}

〈Raising Seniors〉有 11 個腳註。論點本身大多站得住，但有幾個數字和出處對不上。我在 2026-12-16 打開其中撐住關鍵數字的幾條，加上一條沒附腳註的說法，結果如下：

| 論文的說法 | 出處實際寫了什麼 | 我的判定 |
|---|---|---|
| 「76% 的產品主管期望工程師把 AI 能力轉成可規模化的商業成果」（第 163 頁） | 查核日在 Deloitte《2026 Global Software Industry Outlook》頁面全文找不到這個數字，也找不到「產品主管」的調查。頁面標的日期（2026-02-12）和論文腳註（06-23）不同，可能改版過。[[6]](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-telecom-outlooks/software-industry-outlook.html) | 查不到，先別引用 |
| 「65% 的開發者預期 2026 年角色會被重新定義」（第 164 頁） | 2026-12-21 複查，世界經濟論壇網站上這篇文章由 BairesDev 共同創辦人署名。文中的 65% 連到該公司[第四季開發者調查](https://www.bairesdev.com/blog/dev-barometer-q4-the-ai-native-workforce/)。文章日期是 1 月 19 日，論文腳註寫 1 月 5 日。[[7]](https://www.weforum.org/stories/artificial-intelligence/software-developers-ai-work) | 數字有出處。論文寫成「世界經濟論壇指出」，容易讓人誤以為是論壇做的調查 |
| 「神經科學研究了數十年，證明我們犯錯時形成最強的神經連結」（第 166 頁） | 腳註掛在「研究了數十年」後面，引的是 2019 年一篇談研究大腦可塑性的評論文。[[8]](https://doi.org/10.3389/fncel.2019.00066) 我在全文裡沒找到關於犯錯的段落，「犯錯時最強」這半句沒有出處。 | 說法可能有道理，但這個腳註撐不住 |
| 「積極帶新人的資深主管，升遷率明顯較高」（第 175 頁） | 引的是 Sun Microsystems 1996–2009 年的導師計畫報告。我在這份 107 頁報告裡找到的升遷數字，講的都是**被帶的人**，例如 Gartner 個案裡，參加導師計畫的 95 人三年升遷 25%，同部門對照組 5.3%。另一個計畫（SEED）的成績，報告也自承可能因為挑的是高潛力人選。報告提到一份談「帶人者」的研究，但只引了投資報酬率，沒有升遷率。[[10]](http://web.archive.org/web/20250608060757/http://www.mentoringstandard.com/wp-content/uploads/2020/06/2009-Sun-Mentoring-1996-2000-Dickinson.pdf) | 對象不同：有升遷數字的是被帶的人；帶人者升遷較快，這份報告沒給數字 |
| 「AI 能在五秒內解出 99% 的 LeetCode 題目」（第 171 頁） | 沒有腳註。 | 無出處 |
| Matt Beane 在 DORA 2025 報告的話：資深帶新人是在傳遞「很難寫成文件的隱性知識」（第 172 頁） | 報告第 88 頁逐字吻合。同一篇短文還寫：預設的 AI 用法帶來生產力突破，同時擋住了多數開發者的技能成長。[[5]](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf) | 引用正確 |

再補兩個「引得對，但要讀細一點」的例子。

論文用 Protégé 效應說明帶人對資深也有好處，說教別人是加深自己理解最快、最有效的方法之一。[[9]](https://doi.org/10.1007/s10956-009-9180-4) 原始論文的定義其實更窄：學生為了教一個虛擬學生，比為自己學時更肯花力氣，也更願意承認錯誤；重點在投入和責任感。受試者是國中二年級和小學五年級學生，他們教的是電腦裡一個叫 Betty 的虛擬學生。這反而和論文「把邏輯講給同事或另一個 AI 代理聽」的建議接得很順，只是從國中生推到資深工程師，中間還隔著一段。

Deloitte 那份報告裡也有一句和本文相關、但論文沒引的話：對初階開發者的未來，他們訪談的對象「意見遠未一致」，有人覺得維持現狀，有人預期重點會大幅改變。[[6]](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-telecom-outlooks/software-industry-outlook.html)

這些問題不推翻論文的主軸，但會改變它的定位：**這是一篇很有啟發的倡議，不是證明完畢的研究。** 轉述時，數字最好回原出處再查一次。

## 刻意練習：架構演練、程式碼考古、事前驗屍 {#practice}

論文的解方，簡單說就是：既然工作本身不再自動附帶練習，就把練習和工作拆開，另外安排。

作者拿音樂和運動比較：演奏家和運動員會做「刻意練習」，專挑自己最弱的部分練；軟體業過去預設「工作就是練習」，現在必須把兩者分開。他們把這叫做 synthetic struggle，人為設計的難關，要刻意把新人放到必須自己推理的位置上。（第 163、166 頁）

論文點名了三種練習（第 166 頁），下面的例子是我補的：

- **架構演練**（architectural kata）：給一個沒有標準答案的設計題，例如「一個訂單系統要從一天一千筆長到一百萬筆」。可以用 AI，但要講清楚為什麼選這個方案、還有哪些替代方案、在什麼條件下它會失效。
- **程式碼考古**（code archeology）：拿一套舊系統，追問「當初為什麼這樣寫」：哪段邏輯是為了某次事故加的？哪個限制現在已經不存在？哪段看似多餘、其實拿掉就會出事？
- **事前驗屍**（premortem）：假設三個月後這個功能出了大事故，倒推最可能是什麼原因。外部服務掛掉？同一則通知送了兩次？資料格式改了？

三種練習的共同點是：答案沒辦法直接請 AI 生出來交差。AI 可以幫你翻舊程式、列可能的失敗原因，但「為什麼選這個」「這個限制還在不在」得由人拿證據去判斷。

衡量方式也要跟著改。論文建議主管別再問「他這季交了幾個故事點」，改問（第 168 頁）：

> What can this person do now that they couldn't three months ago?

這個人現在能做到哪件三個月前做不到的事？作者自己給了答案範例：如果答案是「他更會用 AI 了」，那只是工具升級；如果答案是「他現在能解釋我們分散式資料庫在一致性上的取捨」（資料存在很多台機器上時，要犧牲一點即時性還是可用性），他才是在往資深的路上走。

## 功能與未來：讓 AI 當追問的老師 {#futures}

論文提出一個框架叫 features versus futures（功能與未來，第 169–170 頁）：

- **功能**：使用者看得到的新東西，直接增加產品價值。
- **未來**：使用者通常看不到，但讓系統更快、更穩、日後更好改的工作。例如重構、補監控、拆掉綁死某家廠商的設計（例子是我舉的）。

偏重功能太久，最後只能停下所有新功能，回頭還債；偏重未來太久，使用者看不到產品進步，就走了。作者認為資深最重要的本事之一，就是知道什麼時候該換邊，而這個判斷要從新人時期就開始教。我喜歡「未來」這個詞勝過「技術債」：債是往回看，欠了多少；未來是往前看，還剩多少選擇。

接著論文挑戰了一條老定律。Brian Kernighan 和 P. J. Plauger 1978 年在《The Elements of Programming Style》寫過：除錯比寫程式難一倍，所以你寫程式時要是已經用盡聰明，就沒有餘力除錯了。論文說，過去這讓「未來」那類工作一直是資深的地盤。作者主張 AI 推翻了這個前提：大型語言模型解釋和除錯複雜邏輯的能力，比從頭寫還強，所以可以更早把新人丟進複雜的任務，讓 AI 當家教。（第 170 頁）這是作者的主張，論文沒有附數據。前面那份 52 人實驗量的是另一件事：人在 AI 幫忙下，自己的除錯能力長得最少。兩件事可以同時成立：AI 很會除錯，人卻因此少練了除錯。論文沒有引用那份實驗，但它的解法剛好對得上：把 AI 設計成會追問的老師（論文叫教學型代理，tutorial agents），不是代勞的工人。

論文舉的追問例子很好用（第 170 頁）：

> 這段程式現在能跑，但如果資料庫的延遲突然多了 200 毫秒，你的錯誤處理會發生什麼事？

一個問題就帶出逾時、重試、連線數用完、使用者重複點擊等一連串系統層面的思考，這些平常是資深才會想到的。

論文把它整理成「讀、做、教」三步（第 170 頁）：

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="raising-seniors-ai-engineer-growth" href="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/read-do-teach.svg' | relative_url }}"><img width="1200" height="600" src="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/read-do-teach.svg' | relative_url }}" alt="讀、做、教三步。讀：用 AI 追問一套既有的複雜系統。做：交出功能時附一份未來影響說明。教：把邏輯講給同事或另一個 AI 代理聽。每一步旁邊附一個可以問的問題，例如資料庫延遲多 200 毫秒會怎樣。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="raising-seniors-ai-engineer-growth-mobile" href="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/read-do-teach-mobile.svg' | relative_url }}"><img width="400" height="930" decoding="async" src="{{ '/assets/img/technical/raising-seniors-ai-engineer-growth/read-do-teach-mobile.svg' | relative_url }}" alt="讀、做、教三步。讀：用 AI 追問一套既有的複雜系統。做：交出功能時附一份未來影響說明。教：把邏輯講給同事或另一個 AI 代理聽。每一步旁邊附一個可以問的問題，例如資料庫延遲多 200 毫秒會怎樣。" class="img-fluid"></a>
  <figcaption>三步的名稱與內容出自論文第 170 頁。每步配的追問和「下一輪」的循環是我的安排：200 毫秒那題在論文裡是 AI 審程式時的提問例子，另外兩題是我補的。自製示意圖；查核日 2026-12-16。</figcaption>
</figure>

「做」那一步的未來影響說明（Future Impact Statement），論文只給了名字。我的寫法會很短，三題就好：這次改動之後，哪些事變容易、哪些變難？它在什麼情況下會壞，壞了怎麼發現？哪些部分是 AI 寫的，我用什麼證據確認它對？這是我的延伸，不是論文的格式。小改動不必填，碰到資料、金錢或其他系統的改動才填，否則很快就會變成 AI 自動產生、沒人讀的樣板。

## 雙向彈弓：新人也在訓練資深 {#slingshot}

回到開頭的雙向彈弓。論文認為資深和新人的關係不該是上下階層，而是互相彈射（第 173 頁）：

- **資深往下傳的**：脈絡（每個「是什麼」背後的「為什麼」）、判斷（敢對一個功能說不）、系統思考（在水花濺起前看見漣漪）。
- **新人往上傳的**：新工具和新做法。他們不知道「正確的做法」，所以會去試「不可能的做法」，用資深還在懷疑的 AI 工具，找到「理論上不該行得通、卻行得通」的工作流程。

這和 DORA 報告裡 Matt Beane 的說法對得上：專業應該從資深流向新人，理想上新的觀點與技能也要往上冒。[[5]](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf)

作者對資深的提醒是「局部最佳」：你爬上了一座山頭，那是座好山，但你忙著守住山頂，看不到旁邊還有更高的山。（第 173 頁）

論文附錄還有一封寫給新人的信，裡面的例子很具體：上週有位新人問，為什麼這麼簡單的問題要用某種資料庫？「結果我們錯了三年，一直在多花錢、拖慢速度。」信裡給新人的建議是：別全盤接受 AI 給的答案，要跟它爭論、問邊界情況、問「這裡失敗了會怎樣」，「用 AI 讓自己想得更多，不是更少」。（第 176–177 頁）

我在〈[Agentic Engineering 學得好的人，不是技術最強的人]({{ '/technical/agentic-engineering-mindset/' | relative_url }})〉寫過帶同事用 Claude Code 的觀察：最後要練的不是指令，而是任務定義和自我檢查的習慣。這篇論文讓我多想到一層：那些習慣不只要教給新人，資深自己也要被新人問一問。

## 面試改看怎麼驗證 AI，不看背了多少題 {#hiring}

如果養成方式改了，招人的方式也得改。論文在這裡下筆最重：AI 能秒解演算法題的年代，傳統的招募訊號「不只過時，還會誤導」，LeetCode 式考題更被說成「毫無價值」；用 AI 交件速度挑人，只會招到「會下指令、卻不會除錯、擴充或顧安全」的人。（第 171–172 頁）

作者想找的新人有四個特質：想掀開 AI 產出看裡面的好奇心、動手前先想清楚流程、能把模糊的商業需求（例如「結帳流程的流失太高」）翻成 AI 代理能執行的規格，以及看得出「AI 的解法技術上對、但會留一堆債」的品味。（第 171 頁）

具體做法是改成「帶著 AI 的面試」：給候選人一個真實的問題和一個 AI 助手，同時看對話和成品。論文附錄 A 的評分表比較四件事（第 176 頁）：會不會把問題拆成能驗證的小塊，而不是把題目原封不動丟給 AI；會不會把檢查 AI 的輸出當成正事；會不會叫 AI 產生刁鑽的輸入來弄壞程式，而不是只測順利的情況；能不能講出自己每次下指令、改程式的理由。正文另外提了兩項：會不會一直修正 AI 的結果，還是收下第一個答案就算；被 AI 搞糊塗時，敢不敢承認、又怎麼走出來。（第 174–175 頁）

為什麼現在就要請新人？論文給了兩個理由（第 172 頁）。一是新人是組織的催化劑：因為有新人，文件終於寫了，資深也不得不重新檢討那支老介面。二是人才懸崖：懂得帶 AI 做事的資深，市面上還不存在，因為還沒被培養出來；今天不請新人，到了 2029 年只能花大錢外聘，而且對方不熟你的文化。

作品集也跟著變。論文說，2026 年一個完成的專案不代表什麼，一句指令就生得出來；值得看的是過程紀錄：和 AI 的對話、在哪裡不同意 AI、AI 出錯或埋了安全漏洞時怎麼處理。（第 175 頁）

還有一句我很同意：「Your interview process is your first product.」面試流程是候選人看到的第一個產品。一家說自己全面導入 AI 的公司，卻要新人在白板上不准用任何工具寫排序，作者說這等於告訴對方，你的工程文化還停在 2018 年。（第 174 頁）

## 這篇論文會在哪裡說過頭 {#limits}

我同意論文的方向，但有四個地方我會保留。

**第一，「AI 是最新、最強的編譯器」只對一半。**（第 162 頁）從「每一代都說新的抽象層是作弊」這個角度看，它說得對。但編譯器的輸入有嚴格的語法，同樣的程式碼編出同樣的結果；自然語言有歧義，AI 遇到沒講清楚的地方還會自己補。所以往上一層之後，工程責任反而多了一項：把模糊的意圖寫成可以獨立驗證的規格和測試。這點和論文要新人練的「把模糊需求翻成規格」其實是同一件事，只是論文的比喻讓它聽起來比實際輕鬆。

**第二，吃苦本身不是重點。** 論文多處把挫折、犯錯和學習綁得很緊，連「No mistakes, no deep neural connections.」（沒有錯誤，就沒有深層神經連結）都寫了，但這句沒有出處。前面那份 52 人實驗也顯示，「只問觀念」的那組照樣遇到很多錯誤、自己解掉，分數仍在高分群；真正傷害學習的是把思考整包交出去，不是 AI 本身。我會把「刻意設計的難關」理解成「保留需要自己推理的那一步」，而不是「讓新人花三天卡在環境設定」。

**第三，「大多數決策都是雙向門」要看是什麼系統。** 論文說 AI 讓實驗成本大降，大多數寫程式的決定都能低成本退回；它同一頁也說資深的任務是別讓新人的快速實驗弄壞核心業務（第 173 頁）。我想把那條界線講得更具體。原型、內部工具、能整段重寫的模組確實如此。但已經扣的款、已經寄給客戶的通知、已經搬完的資料、已經公開給別人串接的介面，程式可以重新產生，現實裡的後果收不回來。AI 降低的是重做的成本，不一定降低決策的代價。

**第四，作者可能低估了 AI 也會參與判斷。** 論文把判斷力、同理心、策略性設計列為最不怕自動化的能力。我不確定這條線守得住多久：今天的模型已經能比較方案、列風險、找反例。如果只是把人的價值從「寫程式」搬到「做架構」，幾年後可能又要再搬一次。我比較放心的是另一組能力：就算 AI 比你聰明，你仍然能定義目標、分辨證據好壞、設計驗證方法，並對結果負責。這是我的看法，論文沒有這樣寫。

## 如果是我帶團隊，會先做這四件事 {#what-i-do}

以下是我的建議，不是論文的步驟：

1. **每季問一次那個問題。** 「他現在能做到哪件三個月前做不到的事？」寫下具體的答案，答不出來就是訊號。這比算交了幾張單有用，而且幾乎不花成本。
2. **在審程式時改一個前提再追問。** 對方說「這裡用非同步處理比較好」，接著問「如果同一則訊息送了兩次呢？」「如果它呼叫的那個服務掛了半小時呢？」答得出來，是真的懂；只會重複術語，就是鸚鵡陷阱。
3. **讓 AI 先追問、再給答案。** 把常用的 AI 工具設定一個「教學模式」：遇到新人在學的主題，先問他的理解和假設，答錯時引導他找證據，他明確要答案時才給。正式事故和趕上線時切回一般模式，別讓教學拖慢救火。Anthropic 那份研究也提到，主流 AI 服務已經有類似的學習模式。[[3]](https://www.anthropic.com/research/AI-assistance-coding-skills)
4. **把「第二個人能不能接手」當成驗收標準。** 用 AI 產生了一堆文件，不代表知識已經傳下去。真正的檢驗是：原本的維護者不在時，另一個人能不能讀懂、修改、驗證並上線一個變更。

反方的看法也要放進來：小團隊、趕著找到產品方向的新創，未必負擔得起每週的架構演練，先活下來比較重要。論文的建議比較適合已經有穩定系統、開始擔心「十年後誰來接」的組織。

## 交給 AI 的是工作，不是長大 {#closing}

回到那個多了一個分號的 if。三天沒找到錯誤的是資深，十秒看出來的是新人；論文要提醒的是，這種互相補位不會自己發生。

AI 會讓兩個人的程式都寫得更快。誰該練哪一步、誰來追問、怎麼知道三個月後他真的會了，還是要有人安排。

## 參考資料

- **[1]** [IT Revolution：Raising Seniors: Rethinking How We Grow Engineers in the Age of AI（Kent Beck 等，Enterprise Technology Leadership Journal, Fall 2026, pp.160–179）](https://reader.itrevolution.com/library/raising-seniors)
- **[2]** [Sourcegraph Blog：Steve Yegge，The Death of the Junior Developer（2024-06-24）](https://sourcegraph.com/blog/the-death-of-the-junior-developer)
- **[3]** [Anthropic：How AI assistance impacts the formation of coding skills（2026-01-29）](https://www.anthropic.com/research/AI-assistance-coding-skills)
- **[4]** [arXiv：Shen &amp; Tamkin，How AI Impacts Skill Formation（2601.20245，v3 2026-11-23）](https://arxiv.org/abs/2601.20245)
- **[5]** [DORA：State of AI-assisted Software Development 2025（PDF，第 88 頁 Matt Beane〈AI: A skill development threat—and opportunity〉）](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf)
- **[6]** [Deloitte Insights：2026 Global Software Industry Outlook](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-telecom-outlooks/software-industry-outlook.html)
- **[7]** [Nacho De Marco，Software developers are the vanguard of how AI is redefining work（World Economic Forum，2026-01-19）](https://www.weforum.org/stories/artificial-intelligence/software-developers-ai-work)。調查原文見 [BairesDev，Dev Barometer Q4（2025-11-26）](https://www.bairesdev.com/blog/dev-barometer-q4-the-ai-native-workforce/)。
- **[8]** [Frontiers in Cellular Neuroscience：Mateos-Aparicio &amp; Rodríguez-Moreno，The Impact of Studying Brain Plasticity（2019）](https://doi.org/10.3389/fncel.2019.00066)
- **[9]** [Journal of Science Education and Technology：Chase 等，Teachable Agents and the Protégé Effect（2009）](https://doi.org/10.1007/s10956-009-9180-4)
- **[10]** [Sun Microsystems Laboratories：Dickinson 等，Sun Mentoring: 1996–2009（TR-2009-185，Internet Archive 存檔）](http://web.archive.org/web/20250608060757/http://www.mentoringstandard.com/wp-content/uploads/2020/06/2009-Sun-Mentoring-1996-2000-Dickinson.pdf)
- **[11]** [Medium：Wanderson Lacerda，The Hollowing Out: Why the "Junior Developer" is an Endangered Species（2026-02）](https://medium.com/@w.lacerda/the-hollowing-out-why-the-junior-developer-is-an-endangered-species-and-what-that-means-for-the-f72f9c8242e4)
