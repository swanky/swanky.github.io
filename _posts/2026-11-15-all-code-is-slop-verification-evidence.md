---
title: "AI 交來的程式看不完，那要看什麼？Lauren Tan：改看證據"
seo_title: "All Code Is Slop (Except Mine) 解讀：Lauren Tan 談 AI 程式驗證、形式方法與 11,000 條 PR"
date: 2026-11-15
published: true
last_modified_at: 2026-12-24
use_evidence_lab: true
show_home_return: true
categories: [technical]
tags: [ai-agent, agentic-engineering, verification, pstack, software-engineering, poteto]
layout: article
cover_image: /assets/img/linkedin/all-code-is-slop-verification-evidence.jpg
cover_alt: "插畫：深藍色的教室裡，戴圓框眼鏡、留長捲髮的講者拿著麥克風，指著大螢幕講解；史旺姬拿著平板和筆，睜大眼睛聽。螢幕上有兩個循環：左邊紅色，小機器人倒出一堆皺紙，一個小人埋在紙堆裡拿放大鏡找問題；右邊綠色，小機器人交出整齊的文件，另一個機器人自己拿放大鏡檢查"
hero_image: true
use_glightbox: true
cta_context: agentic
extra_css: |
  .post-content .tk-en { font-size: 0.9em; color: #5F5B53; font-weight: 400; }
  .post-content .tk-map-wrap { overflow-x: auto; margin: 20px 0; border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; }
  .post-content .tk-map { min-width: 660px; width: 100%; border-collapse: collapse; font-size: 0.94em; margin: 0; }
  .post-content .tk-map caption { caption-side: top; text-align: left; color: #5F5B53; font-size: 0.92em; padding: 10px 14px 8px; }
  .post-content .tk-map th { background: #FBF3DC; border-bottom: 3px solid #E5A300; text-align: left; padding: 10px 12px; vertical-align: top; font-size: 1.05em; }
  .post-content .tk-map th:first-child { background: #E6F2F9; border-bottom-color: #4FA6D5; }
  .post-content .tk-map td { border-bottom: 1px solid #EEE9DD; padding: 8px 12px; vertical-align: top; line-height: 1.35; }
  .post-content .tk-map td a { font-weight: 700; }
  .post-content .tk-map tbody tr:nth-child(even) td { background: #FDFAF3; }
  .post-content .tk-map td:first-child { border-right: 2px solid #E6F2F9; }
  .post-content .tk-map td { scroll-margin: 110px 24px 24px; }
  .post-content .tk-map tbody td:target { background: #FBF3DC; box-shadow: inset 0 0 0 3px #E5A300; }
  .post-content .tk-read { background: #FAF5EA; border: 1px solid #E6E1D6; border-radius: 12px; padding: 6px 22px 10px; margin: 20px 0; }
  @media (max-width: 600px) { .post-content .tk-read { padding: 4px 14px 8px; } }
related_posts:
  - poteto-pstack-trust-before-scale
  - pstack-six-skills-workday
  - cognitive-surrender-ai-review
description: "AI 交來的程式看不完，Lauren Tan 的團隊改看操作影片、截圖與狀態圖。用模擬資料拆分 PR，驗算四起事故沒變，每萬筆 PR 的事故數怎會少 75%。"
keywords: Lauren Tan, Poteto, All Code Is Slop, AI Engineer CODE 2026, 驗證, verification, TLA+, Lean, Bombadil, pstack, statechart, code review, Agentic Engineering, 史旺基, Swanky Studio
---

AI 幫你改完程式，回了一句：「我測過了，沒問題。」

你打開修改內容，兩千行。認真看完要一小時，而它今天還會再交二十份。你會怎麼做？多數人的答案是滑過去、按核准，然後祈禱。

Lauren Tan（網路上叫 Poteto）在 11 月 11 日的 AI Engineer CODE 大會上，給了另一個答案。她說團隊的 code review（合併前由人檢查程式修改），已經縮成在看另一種東西：操作影片、截圖、狀態圖，還有數學驗證的結果。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4260s)

**我的判斷：「改看證據」這一步我買單。她接著說的「最後會沒東西可 review」，我不買單。**

**12 月 18 日更新**　[同樣四起事故，只改 PR 怎麼拆，看看報表能差多少。](#pr-lab)

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>「我測過了」不算證據</strong>：要它交出看得到、別人能重跑的東西，例如操作影片、截圖、狀態圖。</li>
    <li><strong>同一個錯糾正第二次，就別再寫提醒</strong>：改成程式會自動擋下來的檢查，比多一行說明可靠。</li>
    <li><strong>每種驗證只回答一個問題</strong>：畫面走得通、亂點不會壞、事件順序不出錯、演算法算得對，是四件不同的事。</li>
    <li><strong>驗證變便宜了</strong>：這些方法都不新，以前是太貴才沒人用。她投影片上的 42 種檢查，我畫成一張<a href="{{ '/education/software-engineering/testing/' | relative_url }}">全貌圖</a>，逐項寫了是什麼、以前誰負責、AI 時代怎麼做。</li>
    <li><strong>11,000 條與 0.5% 都是團隊自己報的數字</strong>：回退率不是出錯率，別拿來當別人的目標。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">她這次多講了什麼</span><ol class="article-toc-items">
      <li><a href="#context">這場和上一場，數字要分開看</a></li>
      <li><a href="#prose">糾正 AI 的時候，先別急著多寫一行提醒</a></li>
      <li><a href="#evidence">人不看程式修改，改看什麼</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">證據有哪幾種</span><ol class="article-toc-items">
      <li><a href="#tools">四種驗證，各回答一個問題</a></li>
      <li><a href="#race">一個例子：按了取消之後，誰先到？</a></li>
      <li><a href="#cost">驗證變便宜，所以用量該往這裡搬</a></li>
      <li><a href="#map">那張清單上的 42 種檢查：是什麼、以前誰負責、AI 能接手多少</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">哪些可以帶走，哪些不行</span><ol class="article-toc-items">
      <li><a href="#numbers">11,000 與 0.5%，各自的分母是什麼</a></li>
      <li><a href="#limits">我不買單的兩句話</a></li>
      <li><a href="#pr-lab">四起事故沒少，為什麼報表好看了 75%？</a></li>
      <li><a href="#start">如果是我，會從這三件事開始</a></li>
    </ol></li>
  </ol>
</nav>

## 這場和上一場，數字要分開看 {#context}

我在十月寫過一篇[〈Poteto 的 2,500 條 PR，真正值得學的是什麼？〉]({{ '/technical/poteto-pstack-trust-before-scale/' | relative_url }})，整理她較早的一場演講和一場長訪談。功能地圖、把教訓分層放、內外兩圈自動化，那篇都寫過，這裡不重複。

這場的講題是 *All Code Is Slop (Except Mine)*，直譯是「所有程式碼都是垃圾，我寫的除外」，一句自嘲。活動頁標示她是 SpaceXSI 的 Principal Engineer；[[1]](https://ai.engineer/code/2026/talks/lauren-tan) 她在台上說自己做的產品是 Grok Bot。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3662s)

先把數字放好，三個不要混在一起：

- **2,500**：上一場講的，她個人一個月的 PR 數。PR 是一份送出去等合併的程式修改。
- **3,000**：這一場開頭講的，還是她個人，「上個月」。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3720s)
- **11,000**：這一場後段講的，是**整個團隊**上個月送進正式環境的數量。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4500s)

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/three-numbers.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/three-numbers-mobile.svg' | relative_url }}" width="440" height="372"><img src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/three-numbers.svg' | relative_url }}" alt="三個數字的長條圖：上一場演講她個人一個月 2,500 條 PR；這一場開頭她個人上個月 3,000 條；這一場後段整個團隊上個月 11,000 條" width="840" height="292"></picture>
  </a>
  <figcaption>自製圖表，數字皆為講者自述。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3720s">[2]</a>、<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4500s">[2]</a></figcaption>
</figure>

三個都是她在台上自己報的。我沒有找到第二個獨立來源可以核對，所以整篇都把它們當「講者自述」。她也說，走到能在睡覺時交付幾千條 PR，她花了六個月。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3781s)

這場真正新增的內容有三塊：把「驗證」獨立成一層來講、開始用數學方法檢查產品，以及第一次公布團隊層級的數字。下面照這個順序走。

## 糾正 AI 的時候，先別急著多寫一行提醒 {#prose}

她開場先放了一張圖，我認為是整場的地圖。左邊是「低信任」：AI 寫出爛程式，人來驗證，找到問題，再回頭。她在旁邊註記：多數人卡在這裡。右邊是「高信任」：AI 寫出好程式，AI 自己驗證，找到問題，再回頭。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3781s)

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/trust-loops.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/trust-loops-mobile.svg' | relative_url }}" width="440" height="684"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/trust-loops.svg' | relative_url }}" alt="低信任的循環：AI 寫爛程式，人來驗證，找到問題再回頭，多數人卡在這裡。高信任的循環：AI 寫好程式，AI 自己驗證，找到問題再回頭。兩邊差在程式的品質，和誰來驗證" width="840" height="332"></picture>
  </a>
  <figcaption>依演講投影片「help agents write good code」重繪，中文為本文翻譯。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3781s">[2]</a></figcaption>
</figure>

兩個循環長得一樣，只換了兩個詞：「爛」變成「好」，「人」變成「AI」。這篇後面講的所有做法，都是為了換掉這兩個詞。前半段處理第一個，後半段處理第二個。

她用一個倒金字塔說明力氣該花在哪。由大到小四層：[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3781s)

1. **程式本身**：介面怎麼設計、架構怎麼分。
2. **機器會自動跑的檢查**：lint（自動掃描寫法的工具）、型別、各種測試。
3. **驗證**：把程式跑起來實際操作，或用數學方法檢查。
4. **文字**：規則、技能、`AGENTS.md` 這類寫給 AI 看的說明檔，只留給需要判斷的事。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/effort-pyramid.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/effort-pyramid-mobile.svg' | relative_url }}" width="440" height="452"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/effort-pyramid.svg' | relative_url }}" alt="倒金字塔四層，由上到下：程式本身、機器自動跑的檢查、驗證、文字。前兩層結果是確定的，糾正 AI 先放這裡；需要判斷的事才留在後兩層" width="840" height="348"></picture>
  </a>
  <figcaption>自製示意圖，依演講內容重畫，不是原投影片。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3781s">[2]</a></figcaption>
</figure>

前兩層有個共同點：結果是確定的，違規就過不了。所以她的原則是，每次糾正 AI，都先想能不能變成前兩層的檢查，而不是在說明檔裡多加一行。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3840s)

她舉了兩個自家的例子，都很極端。

**第一個：直接禁用 `useEffect`。** 這是 React（做網頁介面的常用工具）裡一個很容易用錯的功能。她說 AI 用不好，所以團隊在產品程式裡整個禁掉，只准自家框架 Dune 的內部使用。從此這類錯誤不必再靠人在 review 時抓。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4020s)

**第二個：禁掉 99% 的程式註解。** 理由來自一次教訓。AI 喜歡用計時器當快速補丁，還會在旁邊寫註解，解釋這個補丁為什麼合理。下一個 AI 讀到，以為這是專案認可的寫法，照抄。計時器越長越多，產品越來越卡。她的結論是：註解沒有強制力，寫了也擋不住任何事。現在改用 lint 規則，錯誤訊息直接告訴 AI 真正該修的地方在哪。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4080s) [[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4140s)

這兩條禁令我都不會照抄。

React 官方文件到今天仍把 Effect 定位成「和 React 以外的系統同步」的正當出口，只是提醒多數情況用不到。[[7]](https://react.dev/learn/you-might-not-need-an-effect) 她能禁，是因為 Dune 把那份責任接走了。沒有替代品就只下禁令，AI 會換一條路繞過去。

註解也一樣。她公開的技能包 pstack 裡有一支 `no-comments`，打開來看，規則比「禁 99%」細：說明「我們改不了的事」的註解可以留；寫著「不要刪」「不要改」的註解，則要先問能不能改成型別、測試或 lint 來強制，改成了才刪。[[5]](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/no-comments/SKILL.md)

**值得帶走的是那個問法：這句提醒，是在保存一個理由，還是在假裝一道防線？** 是理由就留著。是防線，就把它做成真的會擋人的東西。

我自己的網站就有現成的對照。站上規定 RWA 一律寫「現實世界資產」，這條除了寫在給 AI 的說明檔，也寫成一條自動測試，譯錯了測試不會過。反過來，那份說明檔還是很長，裡面一大半仍然只是文字。所以這一節我是邊寫邊心虛的。

## 人不看程式修改，改看什麼 {#evidence}

她說團隊的 code review 現在主要在看「驗證產物」：影片、截圖、圖，以及形式驗證的結果。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4260s)

最基本的一種她叫執行期驗證，講白了就是：給 AI 一個辦法把程式跑起來，自己點、自己看，用的是人類工程師也在用的除錯工具。配套有兩樣，一張從使用者角度列出所有功能的「功能地圖」，讓 AI 不必猜「左邊側欄那個東西」是什麼；還有固定的操作工具，讓它每次用同一套方法操作，省用量，也測得了。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4260s) [[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4320s) 這兩樣的細節在上一篇寫過。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/review-shift.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/review-shift-mobile.svg' | relative_url }}" width="440" height="786"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/review-shift.svg' | relative_url }}" alt="審查的對象換了：以前人逐行看程式修改，量一大就看不完；Lauren Tan 的團隊改看 AI 交出的操作影片、截圖、狀態圖與數學驗證結果，問的是它有沒有做到我要的事" width="840" height="392"></picture>
  </a>
  <figcaption>自製示意圖，依演講內容整理，不是原投影片。右欄四項是她點名的驗證產物。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4260s">[2]</a></figcaption>
</figure>

這個轉換我買單，理由很單純：**人讀程式的速度沒有變，AI 寫程式的速度變了。** 她說 2024 年的時候，上班一天要看同事的三條 PR；現在這個數字大概是三百。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3900s) 三百條不可能每條細看。繼續假裝有在看，比承認看不完更危險，那種狀態我在[〈AI 說「改好了」，你還會再看一眼嗎？〉]({{ '/technical/cognitive-surrender-ai-review/' | relative_url }})寫過。

但「看證據」有一個前提：證據得回答對的問題。一段操作順利的影片，只證明那一次、那條路走得通。

## 四種驗證，各回答一個問題 {#tools}

這場演講裡她點名了四種做法。我把它們排在一起，是因為最常見的誤會，就是拿其中一種的通過，當成另一種的保證。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/four-checks.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/four-checks-mobile.svg' | relative_url }}" width="440" height="896"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/four-checks.svg' | relative_url }}" alt="四種驗證各回答一個問題：跑起來操作，回答這條路走不走得通；性質測試，回答亂點一通會不會打破規則；模型檢查，回答事件換個順序會不會出事；數學證明，回答這個演算法是否一定算對。每一種通過，都不代表其他三種也通過" width="840" height="472"></picture>
  </a>
  <figcaption>自製示意圖。四種做法是演講點名的，「不代表什麼」是我依各工具官方文件補的。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4320s">[2]</a>、<a href="https://github.com/antithesishq/bombadil">[6]</a>、<a href="https://lamport.azurewebsites.net/tla/high-level-view.html">[8]</a>、<a href="https://lean-lang.org/theorem_proving_in_lean4/Introduction/">[9]</a></figcaption>
</figure>

**跑起來操作。** 回答「使用者這條路走不走得通」。不代表沒走過的路也通。

**性質測試。** 你不寫一個個固定案例，改寫「不管怎麼操作，這件事都應該成立」的規則，再讓工具自己在畫面上亂點、亂輸入，看規則會不會被打破。她的團隊用的是 Bombadil，說已經抓到幾個介面上的錯。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4380s) [[6]](https://github.com/antithesishq/bombadil) 它只保證「試過的那些操作」沒問題；規則寫漏了，通過也沒用。

**模型檢查。** 先把產品的行為簡化成一個模型：有哪些狀態、哪些事件會讓它換狀態。工具再把所有可能的事件順序走一遍，找出會違反規則的那一條路。她的團隊用 TLA+ 檢查主要的使用流程，例子是「通知在多台裝置、多個平台之間同步」。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4320s) TLA+ 的作者 Leslie Lamport 自己把話說得很白：它建的模型在程式碼之上，擋不住寫程式時犯的錯。[[8]](https://lamport.azurewebsites.net/tla/high-level-view.html) 模型對了，程式仍可能沒照模型寫。

**數學證明。** 把「這個演算法一定滿足某個條件」寫成精確的命題，由電腦逐步檢查證明。[[9]](https://lean-lang.org/theorem_proving_in_lean4/Introduction/) 她的團隊用 Lean 證明自己寫的長清單顯示元件（只畫出畫面上看得到的那幾列，讓長清單不卡）不會閃爍、不會抖動。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4320s) 證明成立，只表示那個命題成立。命題有沒有寫對、程式是不是真的照那個演算法寫，是另外兩件事。

她對後兩種的說法很節制：還在實驗，看起來有希望，已經找到不少錯，但不是萬靈丹，只是多一層。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4320s) 這句話比任何一個工具名稱都值得記。

## 一個例子：按了取消之後，誰先到？ {#race}

「模型檢查」聽起來最抽象，用一個小例子就懂了。下面是我自己設計的例子，不是她團隊的案例。

你請系統產生一份報表，等了幾秒，按下「取消」。這時有兩個訊息正在往回送：一個是「報表做好了」，一個是「取消成功」。誰先到？

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/cancel-race.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/cancel-race-mobile.svg' | relative_url }}" width="440" height="640"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/cancel-race.svg' | relative_url }}" alt="同樣是產生報表後按下取消：如果做好了的訊息先到，結果是已完成；如果取消成功的訊息先到，結果是已取消。同樣的事件，順序不同，結果不同" width="840" height="440"></picture>
  </a>
  <figcaption>自製示意圖，作者設計的簡化例子。真實系統還有重送、多台裝置同步等情況，這裡都省略了。</figcaption>
</figure>

一般的測試會寫「按取消，應該看到已取消」，然後通過。因為測試環境裡，取消成功那個訊息幾乎每次都先到。正式環境網路一慢，另一個順序就出現了：使用者明明按了取消，卻收到一份報表。

模型檢查做的事，就是把這兩種順序，以及你沒想到的其他順序，全部走一遍。

更有用的其實是前一步。要建模型，你得先回答：「取消」到底指使用者按下去那一刻，還是系統確認取消那一刻？這個問題，多數團隊是出事之後才第一次討論。

她新做的 `statechart` 技能就在這個位置。它拿 TLA+ 的模型去檢查，再把結果畫成一張狀態圖，並列出走到違規狀態的最短路徑。技能說明裡有兩條要求我很喜歡：圖上的字要用「看圖的人」的話寫，不能出現程式裡的變數名；還有，絕不能為了讓檢查通過，把規則改鬆。[[4]](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/statechart/SKILL.md) 她說這種圖配著影片和截圖一起看，比讀程式好 review 得多。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4440s)

## 驗證變便宜，所以用量該往這裡搬 {#cost}

她引用了 Cindy 的一則貼文，投影片上顯示的帳號是 Cindy Sridharan。半年前，Cindy 說自己沒辦法信任 AI，因為一直有細微的錯被合併進去。半年後，她說每天 70% 的 token（AI 的用量計費單位）花在驗證上。Lauren 說這和她自己看到的差不多。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4380s)

接著是整場我最同意的一段：這些都不是新技術，只是好的軟體工程工具，以前因為難懂、難寫、難維護，貴到用不起。AI 把這個成本大幅壓低了。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4440s)

換句話說，AI 讓「寫程式」變便宜是大家都看到的事。**比較少人注意到，它同時讓「檢查程式」變便宜，而且後者才是決定你敢不敢放手的那一半。**

70% 這個數字則不必照抄。它是一個人的使用習慣，加上另一個人說「我也差不多」，不是研究結論。風險低的小修改不需要花七成去驗；動到錢、權限、資料的修改，七成可能還不夠。

## 那張清單上的 42 種檢查：是什麼、以前誰負責、AI 能接手多少 {#map}

講到「這些都不新」的時候，她身後的投影片是一張清單，疊在 Cindy Sridharan 的貼文上，密密麻麻 42 個名詞。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4380s) 這張清單值得慢慢看，因為它回答了一個實際的問題：說要「多花力氣驗證」，到底有哪些事可以做？

清單把檢查分成上線前，以及正式環境裡的部署、發布、發布後三段。這個分法見於 Cindy 2018 年談「在正式環境測試」的文章〈Testing in Production, the safe way〉。[[10]](https://copyconstruct.medium.com/testing-in-production-the-safe-way-18ca102d0ef1) 意思是：測試不該只發生在上線前。程式放上正式環境之後，還有三個階段可以繼續檢查。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/test-stages.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/test-stages-mobile.svg' | relative_url }}" width="440" height="452"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/test-stages.svg' | relative_url }}" alt="測試分四個階段：上線前在自己的環境測，有 20 項；部署、發布、發布後三個階段都在正式環境裡測，分別有 6 項、5 項、11 項" width="840" height="236"></picture>
  </a>
  <figcaption>自製示意圖，依演講投影片上的清單計數。分類架構出自 Cindy Sridharan。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4380s">[2]</a>、<a href="https://copyconstruct.medium.com/testing-in-production-the-safe-way-18ca102d0ef1">[10]</a></figcaption>
</figure>

「部署」和「發布」在這裡是兩件事。部署是把新版放上正式環境，但還沒讓使用者碰到；發布才是開始把使用者導過去。中間這段空檔，就是可以拿真實環境來測、又不會傷到人的時間。

先把投影片上那張清單照原樣排成一張表。英文是投影片上的原名（完整寫法），中文是我的譯名。手機上可以左右滑動。

<div class="tk-map-wrap">
<table class="tk-map">
  <caption>演講投影片上的 42 項檢查，照原本的四欄排列。點名稱，看那一項的說明。</caption>
  <thead><tr>
    <th scope="col">上線前（20 項）<br><span class="tk-en">在自己的環境測</span></th>
    <th scope="col">部署（6 項）<br><span class="tk-en">正式環境，還沒有使用者</span></th>
    <th scope="col">發布（5 項）<br><span class="tk-en">逐步放使用者進來</span></th>
    <th scope="col">發布後（11 項）<br><span class="tk-en">所有人都在用</span></th>
  </tr></thead>
  <tbody>
    <tr><td id="t-01"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-01">單元測試</a><br><span class="tk-en">Unit tests</span></td><td id="t-21"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-21">整合測試</a><br><span class="tk-en">Integration tests</span></td><td id="t-27"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-27">金絲雀發布</a><br><span class="tk-en">Canarying</span></td><td id="t-32"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-32">流量複製</a><br><span class="tk-en">Teeing</span></td></tr>
    <tr><td id="t-02"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-02">功能測試</a><br><span class="tk-en">Functional tests</span></td><td id="t-22"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-22">新舊比對</a><br><span class="tk-en">Tap compare</span></td><td id="t-28"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-28">監控</a><br><span class="tk-en">Monitoring</span></td><td id="t-33"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-33">效能剖析</a><br><span class="tk-en">Profiling</span></td></tr>
    <tr><td id="t-03"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-03">元件測試</a><br><span class="tk-en">Component tests</span></td><td id="t-23"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-23">負載測試</a><br><span class="tk-en">Load tests</span></td><td id="t-29"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-29">流量調配</a><br><span class="tk-en">Traffic shaping</span></td><td id="t-34"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-34">紀錄與事件</a><br><span class="tk-en">Logs / events</span></td></tr>
    <tr><td id="t-04"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-04">模糊測試</a><br><span class="tk-en">Fuzz tests</span></td><td id="t-24"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-24">影子流量</a><br><span class="tk-en">Shadowing</span></td><td id="t-30"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-30">功能開關</a><br><span class="tk-en">Feature flagging</span></td><td id="t-35"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-35">混沌測試</a><br><span class="tk-en">Chaos testing</span></td></tr>
    <tr><td id="t-05"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-05">性質測試</a><br><span class="tk-en">Property based tests</span></td><td id="t-25"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-25">設定測試</a><br><span class="tk-en">Config tests</span></td><td id="t-31"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-31">例外追蹤</a><br><span class="tk-en">Exception tracking</span></td><td id="t-36"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-36">監控</a><br><span class="tk-en">Monitoring</span></td></tr>
    <tr><td id="t-06"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-06">形式驗證</a><br><span class="tk-en">Formal verification</span></td><td id="t-26"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-26">長時間測試（浸泡測試）</a><br><span class="tk-en">Soak tests</span></td><td></td><td id="t-37"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-37">A/B 測試</a><br><span class="tk-en">A/B tests</span></td></tr>
    <tr><td id="t-07"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-07">靜態分析</a><br><span class="tk-en">Static analysis</span></td><td></td><td></td><td id="t-38"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-38">分散式追蹤</a><br><span class="tk-en">Tracing</span></td></tr>
    <tr><td id="t-08"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-08">變異測試</a><br><span class="tk-en">Mutation tests</span></td><td></td><td></td><td id="t-39"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-39">動態探索</a><br><span class="tk-en">Dynamic exploration</span></td></tr>
    <tr><td id="t-09"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-09">覆蓋率</a><br><span class="tk-en">Coverage tests</span></td><td></td><td></td><td id="t-40"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-40">真實使用者監測</a><br><span class="tk-en">Real user monitoring</span></td></tr>
    <tr><td id="t-10"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-10">基準測試</a><br><span class="tk-en">Benchmark tests</span></td><td></td><td></td><td id="t-41"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-41">稽核</a><br><span class="tk-en">Auditing</span></td></tr>
    <tr><td id="t-11"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-11">契約測試</a><br><span class="tk-en">Contract tests</span></td><td></td><td></td><td id="t-42"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-42">值班經驗</a><br><span class="tk-en">Oncall experience</span></td></tr>
    <tr><td id="t-12"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-12">寫法檢查</a><br><span class="tk-en">Lint tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-13"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-13">驗收測試</a><br><span class="tk-en">Acceptance tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-14"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-14">回歸測試</a><br><span class="tk-en">Regression tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-15"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-15">冒煙測試</a><br><span class="tk-en">Smoke tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-16"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-16">易用性測試</a><br><span class="tk-en">Usability tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-17"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-17">介面測試</a><br><span class="tk-en">UI/UX tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-18"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-18">滲透測試</a><br><span class="tk-en">Penetration tests</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-19"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-19">威脅建模</a><br><span class="tk-en">Threat modeling</span></td><td></td><td></td><td></td></tr>
    <tr><td id="t-20"><a href="{{ '/education/software-engineering/testing/' | relative_url }}#t-20">效能測試</a><br><span class="tk-en">Performance tests</span></td><td></td><td></td><td></td></tr>
  </tbody>
</table>
</div>

每一項的說明，我放在學習區的[測試全貌圖]({{ '/education/software-engineering/testing/' | relative_url }})，點一項就打開，也可以照程度、照手上的情況挑著看。每項用同一個順序回答：它是什麼、舉個例子、什麼時候用、怎麼開始、該交出什麼證據、要人把關什麼、容易誤會的地方。再往下還有以前誰負責、目標與效益、AI 時代分哪三步做、誰定義過、可用的工具。

哪些話是誰的，先說清楚。定義是我依一般軟體工程的用法寫的，例子是我自己擬的一般情境。「以前誰負責」是業界常見的分工，各家公司不同，小團隊常常一個人全包。AI 時代怎麼做、要人把關什麼，是我的建議，不是 Lauren 或 Cindy 的原話；演講裡點名用過的，我會標出來。

這裡先講我看完的四個結論，再講這張清單該怎麼讀。

**一、這些工作原本散在很多人身上。** 以主要負責的人來算，42 項裡：開發工程師 17 項、維運人員 13 項、測試人員（QA）3 項、產品經理或需求方 3 項、設計師或使用者研究員 2 項、架構師或技術主管 2 項、資安人員 1 項、稽核人員 1 項。所以「驗證」從來不是測試人員一個人的事，大半本來就在工程師和維運人員手上，只是很多項太花時間，排不進行程。AI 降低的是做這些事的成本，該負責的人沒有換。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/who-owned.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/who-owned-mobile.svg' | relative_url }}" width="440" height="572"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/who-owned.svg' | relative_url }}" alt="長條圖：42 項檢查以主要負責的人計，開發工程師 17 項、維運人員 13 項、測試人員 3 項、產品經理或需求方 3 項、設計師或使用者研究員 2 項、架構師或技術主管 2 項、資安人員 1 項、稽核人員 1 項" width="840" height="412"></picture>
  </a>
  <figcaption>自製圖表。主要負責人是我依常見分工做的歸類，不是演講內容；各家公司分工不同。</figcaption>
</figure>

**二、越前面的階段，越能放手。** 上線前那 20 項都在自己的環境裡跑，跑壞了重來就好。這 20 項裡有 16 項能讓 AI 做完、交出證據；驗收、易用性、滲透測試、威脅建模仍然要人主導。Lauren 整場講的方法，絕大部分落在這一段。

**三、越後面的階段，AI 越適合「讀」，越不適合「動手」。** 正式環境裡的紀錄、追蹤、錯誤回報量很大，正好是 AI 擅長消化的東西。但調流量、關機器、套設定，每一個動作都碰得到真的使用者。這一段我會讓它提建議、準備好指令，按下去的仍然是人，或是一條事先寫死的規則。

**四、有幾項從頭到尾是人的。** 易用性、威脅建模、驗收條件、A/B 測試要比什麼。它們的共同點是：問的不是「程式有沒有照規則跑」，而是「規則本身對不對」。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/stage-handoff.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/stage-handoff-mobile.svg' | relative_url }}" width="440" height="640"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/stage-handoff.svg' | relative_url }}" alt="四個階段的分工：上線前 AI 自己做完並交出證據，人看證據、定規格；部署時 AI 寫腳本讀結果，人決定何時跑；發布時 AI 盯數字提建議，人事先寫死退回條件；發布後 AI 大量閱讀整理線索，人下結論、管權限" width="840" height="388"></picture>
  </a>
  <figcaption>自製示意圖，是我的建議，不是演講內容。各階段的技能與工具數量，依 42 項說明裡「可用的工具」統計。</figcaption>
</figure>

要排順序的話，我會分三步。第一步，讓現有的檢查能用一個指令重跑：測試、寫法檢查、靜態分析。第二步，補上專門抓「測試沒在測」的手法：性質測試、變異測試、模糊測試。第三步，才接正式環境的回饋：監控、例外追蹤、真實使用者監測，並把線上學到的事變回前兩步的檢查。

如果只挑一項先做，我會選變異測試。AI 寫的測試最常見的毛病是看起來很多、其實沒在測。變異測試剛好是檢查這件事的工具，以前嫌它跑起來太慢太貴，現在這個理由弱了很多。

### 這張清單該怎麼讀

<div class="tk-read" markdown="1">

- **42 個名字，其實是 41 件事。** 監控出現兩次：發布時看一次，發布後繼續看。
- **它們不是互相排斥的分類。** 清單混了好幾種角度：測多大的範圍（單元、元件、整合）、為了什麼目的（功能、回歸、驗收）、用什麼手法（模糊、性質、變異）、量什麼（覆蓋率、效能）、怎麼控制發布（金絲雀、功能開關）。同一條測試可以同時是整合測試、功能測試，也是回歸測試。
- **階段不是限制。** 整合測試、負載測試、效能剖析在測試環境也能做，清單只是把它們放在最常見的位置。
- **有幾項是上下關係。** 效能測試是總稱，基準測試、負載測試、長時間測試都算在裡面；寫法檢查是靜態分析的一種。

</div>

**這些名詞沒有統一的官方定義。** Martin Fowler 寫「單元測試」和「整合測試」的時候，開頭都先說這個詞在業界用得很鬆，不同團隊講的範圍不一樣。[[15]](https://martinfowler.com/bliki/UnitTest.html) 所以每一項的說明都有一欄「誰定義過」，我列出找得到的權威出處：Martin Fowler 的網站、Google 的《SRE》一書、OWASP、Nielsen Norman Group 等。每個連結我都打開確認過，旁邊是我對那一頁的轉述，不是逐字翻譯。找不到公認出處的，我會直接寫找不到。

想先建立整體觀念，可以從 Fowler 的「測試金字塔」開始：底層快又小的單元測試要多，從畫面一路測到底的測試要少。[[16]](https://martinfowler.com/bliki/TestPyramid.html) Lauren 引用的這張清單，等於把這座金字塔往正式環境再延伸了三段。

Google 的做法可以當對照。《Software Engineering at Google》把測試分成兩個維度來看：「大小」是跑一次要用多少資源，「範圍」是一次驗證多少程式。書裡給的粗略比例是 80% 小範圍的單元測試、15% 中範圍的整合測試、5% 從頭測到尾的測試。[[17]](https://abseil.io/resources/swe-book/html/ch11.html)

### 先認識幾個到處用得上的現成工具

每一項說明裡的「可用的工具」，只列和它直接有關的。另外有三支通用的技能，幾乎每一項都用得上，只在最貼近的幾項再點名：[superpowers](https://github.com/obra/superpowers) 的 `test-driven-development`（寫程式前先寫測試）、`systematic-debugging`（遇到錯先找原因，再提修法）、`verification-before-completion`（說「做完了」之前，先跑驗證、看到輸出）。[[11]](https://github.com/obra/superpowers)

網頁操作類的檢查有兩個選擇。Playwright 官方有一組 Test Agents，分成規劃、產生、修復三個代理。[[12]](https://playwright.dev/docs/test-agents) Anthropic 的 `webapp-testing` 是用 Playwright 操作本機網頁、截圖、看瀏覽器紀錄的工具組。[[13]](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md) Lauren 的 pstack 裡還有兩支和這張清單特別合：`create-verification-skill` 替你的專案產生一支「照使用者的方式操作」的驗證技能，[[14]](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/create-verification-skill/SKILL.md) [`correct`](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/correct/SKILL.md) 把 AI 反覆犯的錯變成自動檢查。

三件事先講在前面。這些技能我只讀過官方簡介，沒有實測。Bombadil 和 k6 是工具，不是 skill，要自己接進流程。算下來，42 項裡 19 項有對得上的現成技能，5 項只有工具，18 項兩種都沒有。沒有的多半落在正式環境那三段：那裡靠的是你們自己的平台和權限管理，不是裝一支技能就有。

## 11,000 與 0.5%，各自的分母是什麼 {#numbers}

她公布的團隊數字，我整理成一張表。左欄是她說的，右欄是我認為不能直接推論的事。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4500s) [[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4560s)

| 她在台上說的 | 不能直接推論 |
|---|---|
| 團隊上個月送出約 11,000 條 PR | 不等於 11,000 個功能。一件事可以拆成一條，也可以拆成十條。 |
| 十月有 227 人至少貢獻一條 PR | 不等於 227 位全職工程師。她另外提到，不熟專案、順手改一下的貢獻者變多了。 |
| 大約每天出一個穩定版 | 沒說每一版改了多少。 |
| 被回退的 PR 比例穩定在約 0.5% | 不等於只有 0.5% 有錯。見下一節。 |
| 啟動、打字、開新對話、切換對話都比上線時快 | 沒有公布測量條件與原始數據，外人無法重現。 |

全部是概數，全部是團隊自述。她沒有把這些包裝成實驗結果，我也不想替她升級。

我會留意的反而是 227 這個數字。它說明這套環境不只服務老手：不熟專案的人丟進來的修改，也被同一批檢查接住了。如果這是真的，那比 11,000 更有說服力。

## 我不買單的兩句話 {#limits}

**第一句：「到某個時候，你會發現沒東西可 review 了，可以讓 AI 合併大多數自己的 PR。」**[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4200s)

她的推論是：每擋掉一類錯，review 要看的東西就少一類，少到最後就沒了。這個推論漏了一種東西：沒有人想過要檢查的錯。檢查只擋得住你已經見過、而且寫得成規則的問題。需求理解錯了、做了不該做的功能、新型態的資安漏洞，都不在任何一條 lint 裡。

她最後展示的流程是：每次出新版，系統自動開一批 AI 把整個產品當使用者亂用一輪，找到錯就開修正 PR，而且自動合併。她自己也說這聽起來很瘋狂。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4680s) 對一個桌面應用，改壞了隔天再出一版，這也許可以接受。換成改了就收不回來的事，例如刪資料、動帳務、發通知給所有客戶，就是另一個問題。上一篇談過這道「單向門」，這場演講沒有再碰。

**第二句：回退率約 0.5%，所以品質沒有下降。**

回退率量的是「被整條撤掉的 PR 佔多少」。有錯的 PR 不一定會被回退，也可能再開一條 PR 補上。還沒被發現的錯，當然也不在裡面。在一個 AI 會自動開修正 PR 的團隊，回退率偏低甚至是可以預期的：錯被下一條 PR 蓋過去了，而那一條也算進 11,000。

<figure>
  <a href="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/revert-rate.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="all-code-is-slop" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/revert-rate-mobile.svg' | relative_url }}" width="440" height="468"><img loading="lazy" decoding="async" src="{{ '/assets/img/technical/all-code-is-slop-verification-evidence/revert-rate.svg' | relative_url }}" alt="有錯的 PR 有三種下場：整條被回退、另開一條 PR 補上、還沒被發現。回退率只算到第一種，約 0.5%" width="840" height="316"></picture>
  </a>
  <figcaption>自製示意圖，三格的實際比例沒有公開。0.5% 為團隊自述。來源：<a href="https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4500s">[2]</a></figcaption>
</figure>

**光看 0.5% 的回退率，還判斷不了品質有沒有變。** 我會再看使用者遇到的問題有沒有變少。

## 四起事故沒少，為什麼報表好看了 75%？ {#pr-lab}

如果主管看完圖，問我能不能把每人每週的 PR 數訂成目標，我想先借他的電腦，拖一下這個滑桿。

{% include evidence-lab.html topic="pr" %}

這是我設計的反例。把同一項修改拆成測試、資料表、後端和畫面四筆 PR，最後仍一起上線。假設交到使用者手上的程式一模一樣，每萬筆 PR 的事故數就從 50 降到 12.5。**少掉的那 75%，沒替使用者少掉任何一起事故。**

### 回頭看原圖，先把兩條線拆開讀

[Jean-Michel Lemieux 貼的 Shopify 圖表](https://x.com/jmwind/status/2133007274528379291)有兩個刻度。橘色虛線看右邊，每週合併幾千筆 PR。藍色實線看左邊，每萬筆合併 PR 對應幾起被評為 bad 或 worst 的事故。它按事故建檔週計算，每次看連續四週。圖尾的 0.08 是每萬筆合併 PR 對應的事故起數。圖上沒把事故逐一連回造成問題的 PR，算不出幾成 PR 引發事故，也不能拿它和 Lauren 演講裡的回退率比。

原圖沒有告訴我們一項功能拆了幾筆。我也沒有證據說 Shopify 把工作切細了。這個實驗只指出一件事。**在比較兩支團隊之前，先查兩邊怎麼切工作。** 小批次有可能讓人更早發現錯誤，值得再看的是，同樣大小的需求從提出到可用花了多久，有多少人真的用成了。

[Lauren 在 X 的回應](https://x.com/poteto/status/2133398629218210138)把 PR 和提交次數當作找人聊聊的線索。她還提到完成的專案和成品品質。這一點我會留著。有人連續交完幾件難做的事，我會找他問哪一步省了時間，再請第二組人用同一招試一輪。能不能在另一個服務重現，比誰排第一有用。

### 讓 AI 交一份能對帳的事故紀錄

拿上面的例子開會，我會先給 AI 兩筆可手算的驗收資料。

- 第 7 次部署出了三起不同事故，編號 12、13、14。值班人員把整版退回去。
- 第 31 次部署出了第 15 號事故，團隊緊急補了一版。假設回退和緊急修補也各部署一次，都已算進這四週的 40 次部署。其餘部署沒出事。

按 [DORA 的變更失敗率定義](https://dora.dev/guides/dora-metrics-four-keys/)，看的是多少比例的部署需要立即介入。回退和緊急修補都算。第 7 次部署有三起事故，分子仍只加一。把上面的通知重送兩次，報表應該只有通知數跟著變。

我會分開存部署、事故和通知，各自有編號。再用一張對照表記錄哪次部署引發哪起事故、誰確認的。先按部署編號去重，才拿需要介入的部署數除以全部部署數。找不到原因的事故另列，保留給人查。否則把三張表接在一起數列數，值班系統重試一次，軟體品質就跟著變一次。

還有一個容易穿幫的地方。週日部署，週二才報案，算哪一週？我的做法是事故趨勢照建檔週看，部署風險回填到上線那週，標出資料截至哪一天。最近一週還在等遲來的通報，先保留判斷。**如果這張圖要用來決定能不能加快發布，我還要看結帳失敗的訂單數、總訂單數和受影響時間。** 四起事故全發生在半夜，和擋住午間尖峰結帳，我會做不同的決定。

想看 Lauren 演講裡哪些體感指標往反方向走，去 [POTETO CLUB 對照三張投影片的數字與這次更新](https://poteto-club.betterazalea.chatgpt.site/columns/reading-the-pr-chart/#update)。換成遊戲，同樣的陷阱藏在[每秒 60 格的兩次轉彎]({{ '/technical/xqc-ai-livestream/' | relative_url }}#frame-lab)。本節資料查核於 2026 年 12 月 18 日。

## 如果是我，會從這三件事開始 {#start}

她結尾的建議很務實：先別急著蓋自動化工廠。如果 AI 單次交出來的東西就是爛的，把它自動化只會得到更多爛東西，還得燒更多用量去救。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=4620s)

照這個順序，不管你用哪一家的 AI 寫程式，我覺得有三件事現在就能做。

1. **把「我測過了」換成一份證據。** 下次交代工作時多加一句：做完後把你實際操作的步驟和結果截圖給我，並寫出哪些情況你沒有試。先求有，再求能重跑。
2. **找出你說過兩次以上的那句提醒。** 翻最近的對話，多半找得到。然後問：這能不能變成一個寫錯就過不了的檢查？能，就花半小時做掉。不能，才留在說明檔裡。
3. **挑一個流程，先把「取消是什麼意思」這種問題說清楚。** 不必學 TLA+。光是畫出有哪些狀態、哪些事件會換狀態，通常就會發現兩個沒人回答過的問題。

第三件事做下去，如果那個流程夠重要、順序夠亂，再考慮模型檢查。它是多一層，不是入場券。

她把寫程式的人比喻成園丁：程式一直長，你管的是它沿著什麼長。[[2]](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3900s) 我自己會記另一句更土的話。

**AI 說它做完了，那是一句話。它交出來的影片、截圖和那張圖，才是可以拿來檢查的東西。** 人的時間有限，就該花在後者，還有那些沒有人想到要檢查的地方。

## 參考資料

演講時間點連結對應主辦單位的整場直播錄影。官方逐字稿為機器轉錄，頁面註明仍有辨識錯誤；本文的引述是中文轉述，不是逐字翻譯。42 項說明裡的工具連結直接連到各自的官方說明頁，不另外編號。原文查核於 2026 年 11 月 15 日。新增的事故率實驗及貼文查核於 12 月 18 日，來源連結附在該節。42 項檢查的逐項說明，12 月 24 日起移到學習區的測試頁。

- **[1]** [AI Engineer CODE 2026：Lauren Tan〈All Code Is Slop (Except Mine)〉演講頁與逐字稿](https://ai.engineer/code/2026/talks/lauren-tan)
- **[2]** [AI Engineer：AIE CODE 整場直播錄影（本場約 1:01:02–1:18:38）](https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=3662s)
- **[3]** [AI Engineer：All Code Is Slop (Except Mine) — Lauren Tan, SpaceXSI（單場影片）](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- **[4]** [pstack：statechart 技能說明（2026-11-13 版本）](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/statechart/SKILL.md)
- **[5]** [pstack：no-comments 技能說明（2026-11-13 版本）](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/no-comments/SKILL.md)
- **[6]** [Antithesis：Bombadil，網頁與終端機介面的性質測試工具](https://github.com/antithesishq/bombadil)
- **[7]** [React 官方文件：You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- **[8]** [Leslie Lamport：A High-Level View of TLA+](https://lamport.azurewebsites.net/tla/high-level-view.html)
- **[9]** [Lean 官方教材：Theorem Proving in Lean 4 導論](https://lean-lang.org/theorem_proving_in_lean4/Introduction/)
- **[10]** [Cindy Sridharan：Testing in Production, the safe way](https://copyconstruct.medium.com/testing-in-production-the-safe-way-18ca102d0ef1)（Medium，2018）
- **[11]** [obra/superpowers：test-driven-development、systematic-debugging、verification-before-completion 技能](https://github.com/obra/superpowers)
- **[12]** [Playwright 官方文件：Test Agents](https://playwright.dev/docs/test-agents)
- **[13]** [Anthropic skills：webapp-testing 技能說明](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md)
- **[14]** [pstack：create-verification-skill 技能說明（2026-11-13 版本）](https://github.com/cursor/plugins/blob/3dbd22ff12742fb28c9700b9760baa29ed41dc13/pstack/skills/create-verification-skill/SKILL.md)
- **[15]** [Martin Fowler：UnitTest](https://martinfowler.com/bliki/UnitTest.html)
- **[16]** [Martin Fowler：TestPyramid](https://martinfowler.com/bliki/TestPyramid.html)
- **[17]** [《Software Engineering at Google》第 11 章：Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html)

想看這套方法的前半段，可以接著讀[〈Poteto 的 2,500 條 PR〉]({{ '/technical/poteto-pstack-trust-before-scale/' | relative_url }})，或從 [Agentic Engineering 系列]({{ '/technical/agentic-engineering/' | relative_url }})挑一篇開始。
