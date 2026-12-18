---
title: "xQc 是誰？他用 AI 做遊戲，為什麼工程師也來看？"
seo_title: "xQc 是誰？從六步輸棋到直播用 AI 做遊戲，學會怎麼請 AI 改到能用"
date: 2026-12-14
published: true
last_modified_at: 2026-12-18
use_evidence_lab: true
show_home_return: true
categories: [technical]
tags: [AI Agent, 遊戲開發, 提示詞, Roblox, Claude Code, Codex]
layout: article
cover_image: /assets/img/linkedin/xqc-ai-livestream.jpg
cover_alt: "史旺姬在直播麥克風前握著手把試玩，橘色小車開上跨海公路，機器人還在拼最後一段橋。"
hero_image: true
use_glightbox: true
cta_context: agentic
related_posts:
  - ai-prompt-intj
  - notch-claude-game-engine
  - pstack-six-skills-workday
description: "xQc 用 AI 做遊戲，怎麼說清楚哪裡不對？動手調車速，再比較兩段同樣每秒 60 格的模擬資料，找出平均值藏住的連續慢格。"
keywords: "xQc, Roblox, Lauren Tan, poteto, Thariq Shihipar, Codex, Claude, AI 遊戲開發, Vibe Coding, 產品驗收"
extra_css: |
  .post-content h2 { scroll-margin-top: 100px }
  article h1 { text-wrap: balance }
  .post-content .xq-photo img { display: block; width: 100%; height: auto }
  .post-content .xq-photo figcaption { text-align: left; line-height: 1.65 }
  .post-content .xq-photo small { display: block; font-size: .9em; margin-top: .25em }
  .post-content .twitter-tweet { margin: 1.5rem auto !important; max-width: 100% }
  .post-content blockquote.twitter-tweet p { text-align: left; margin: 0 0 .5rem }
  .post-content .xq-note { border-left: 3px solid #e5a300; padding: .25rem 0 .25rem 1.2rem; margin: 1.5rem 0 }
  .post-content .xq-note p { text-align: left; margin: 0 }
  .post-content .xq-note p + p { margin-top: 1rem }
  .post-content .xq-fig { margin: 1.8rem 0 }
  .post-content .xq-fig :is(a,picture,img) { display: block; width: 100%; height: auto }
  .post-content .xq-fig figcaption { text-align: left; margin-top: .65rem }
  .post-content .xq-time { width: 100%; display: table; table-layout: fixed }
  .post-content .xq-time tr :is(th,td) { font: inherit; font-size: 1rem; line-height: 1.65; text-align: left; white-space: normal; min-width: 0; padding: .55rem .45rem; vertical-align: top; letter-spacing: normal }
  .post-content .xq-time tr th { width: 6.5em; font-weight: 700; color: #704900; background: #faf5ea }
  .post-content .xq-lab { padding: clamp(1rem,3vw,1.65rem); border-radius: 12px; background: #faf5ea; margin-block: 1.6rem; text-align: left }
  .post-content .xq-lab p { text-align: left; margin: 0 0 .85rem }
  .xq-lab label { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .25em; font-weight: 700 }
  .xq-lab input { display: block; width: 100%; height: 44px; margin: 0 0 .5rem; accent-color: #825600; cursor: pointer }
  .xq-lab output { display: block; text-align: center; background: #12263d; color: white; padding: 1rem; border-radius: 10px; font-variant-numeric: tabular-nums; line-height: 1.5 }
  .xq-lab output strong { display: block; font-size: 2rem; color: #ffd273; background: none }
  .xq-lab button { font: inherit; font-size: 1rem; min-height: 44px; padding: .4em .8em; background: white; border: 1px solid #8a5d00; border-radius: 10px; color: #704900; cursor: pointer; margin-top: 1em }
  .xq-lab button:hover { background: #ffecb4 }
  .post-content .xq-lab [hidden] { display: none }
  .post-content .xq-lab [role="status"] { font-size: .95rem; margin-left: .6em }
  .post-content .xq-lab :is(input,button):focus-visible { outline: 3px solid #265e88; outline-offset: 2px }
---

我原來也不知道 xQc 是誰。後來才知道，這三個字母是一位加拿大遊戲實況主的網名。[[1]](https://www.chess.com/players/xqc)

2026 年 12 月 12 日，有人在 X 上提到他。底下有一則回覆，問的正是我想問的。

**「What's XQC」**（xQc 是什麼？）[[2]](https://x.com/thsottiaux/status/2131631435949961222)

發問的是 Tibo Sottiaux。他在 OpenAI 負責 Codex，一套會幫人寫程式的 AI 工具。[[3]](https://forum.openai.com/en/public/events/codex-is-for-everyone-why-codex-matters-beyond-code-fa40puy7wi)

當天晚上，xQc 在另一串討論裡問 Tibo，能不能抽一分鐘聊聊？他想挑戰更複雜的東西。隔天凌晨，Tibo 請他傳私訊。[[4]](https://x.com/xQc/status/2131722100394393608)[[5]](https://x.com/thsottiaux/status/2131841555300585796)

到了 14 日，Tibo 已經請 AI 看 xQc 的整場直播，幫忙挑出值得留意的意見。[[6]](https://x.com/thsottiaux/status/2132299722757165320)

xQc 到底播了什麼，讓工程師想看完整場？

xQc 在直播裡請 AI 幫忙做遊戲。就拿他第一天蓋的那座城來說，從空中看，機場、高樓、火山，什麼都有。等他操控角色走了一趟，卻嫌城太大。[[7]](https://www.youtube.com/watch?v=uaCyO5FRyyo)[[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)[[9]](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/)

我最想學的，就是他怎麼試。就算你不做遊戲，也可能碰過類似的事。請 AI 寫一則外拍通知，讀起來挺順的。傳到群組，第一個人卻問「所以明天幾點、在哪裡碰面？」

**怎麼跟 AI 說清楚哪裡不對？改完，怎麼知道有沒有用？** 我做了個小實驗，讓你動手調車速，看看從路牌出現到入彎還剩幾秒。最後，再拿一則外拍通知試一次。

**12 月 18 日更新**　[把轉彎時間往前挪，兩段同樣每秒 60 格的畫面，哪一段比較吃虧？](#frame-lab)

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>xQc 是誰？</strong>他是加拿大的遊戲實況主。打《鬥陣特攻》，他拿過世界盃最有價值選手。換成西洋棋，觀眾也看過他六步就輸。</li>
    <li><strong>工程師來看什麼？</strong>看一個很懂遊戲的人，怎麼用剛上手的工具。光是送出指令，xQc 就有個疑問。怎麼知道 AI 已經開始做了？</li>
    <li><strong>下次怎麼請 AI 改？</strong>先找出哪一步卡住，再挑一件事來改。像「車子很難開」，如果是看到路牌時已經來不及轉，就試著讓路牌早點出現，再找沒跑過這段路的人試一次。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">一場直播，兩邊都在學</span>
      <ol class="article-toc-items">
        <li><a href="#chess">xQc 是誰？從電競世界盃到直播學下棋</a></li>
        <li><a href="#guests">工程師教他用 AI，也看他在哪裡卡住</a></li>
        <li><a href="#lesson">動作說不清楚，xQc 乾脆自己滾一圈</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">怎麼跟 AI 說，改完怎麼試</span>
      <ol class="article-toc-items">
        <li><a href="#words">車子老是開過頭，該怎麼跟 AI 說？</a></li>
        <li><a href="#corner">動手調車速，看看還剩幾秒能轉彎</a></li>
        <li><a href="#frame-lab">同樣每秒 60 格，為什麼偏偏入彎那一下卡？</a></li>
        <li><a href="#team">帶回團隊，怎麼找出工具哪裡難用？</a></li>
        <li><a href="#invite">換成一則外拍通知，怎麼知道改好了？</a></li>
        <li><a href="#sources">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## xQc 是誰？從電競世界盃到直播學下棋 {#chess}

下圖左邊那位金髮選手就是 xQc。他叫 Félix Lengyel，來自加拿大魁北克。把 Félix 最後的 x 接上魁北克的縮寫 Qc，就成了他的網名。[[1]](https://www.chess.com/players/xqc)

<figure class="xq-photo">
  <img src="{{ '/assets/img/technical/xqc-ai-livestream/xqc-owwc-2018.jpg' | relative_url }}" width="1208" height="805" loading="lazy" alt="2018 年《鬥陣特攻》世界盃現場，左邊穿紅白隊服的是 xQc，右邊是 Jayne。">
  <figcaption>2018 年《鬥陣特攻》世界盃，左為 xQc，右為 Justin「Jayne」Conroy。<small>Dallas Fuel 影片截圖〈<a href="https://commons.wikimedia.org/wiki/File:XQc_at_OWWC_2018.jpg">XQc at OWWC 2018</a>〉，採用 <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> 授權，原圖未修改。</small></figcaption>
</figure>

2017 年，他跟加拿大隊打進《鬥陣特攻》世界盃決賽。加拿大拿了亞軍，xQc 拿下最有價值選手。[[1]](https://www.chess.com/players/xqc)

後來，他在直播平台 Twitch 玩各種遊戲。根據 Streams Charts 統計，到 2022 年，他的總觀看時數已經連續三年在 Twitch 實況主中排名第一。[[10]](https://streamscharts.com/news/top-twitch-streamers-2022)

看他打自己拿手的遊戲，當然有意思。我反而想給你看一盤他輸得很快的棋。

2020 年 3 月，xQc 開始直播下西洋棋。隔月，西洋棋特級大師中村光（Hikaru Nakamura）就在直播裡教他。後來 Chess.com 辦了場實況主棋賽，叫 PogChamps，也把這種邊播邊教的方式搬進比賽。[[11]](https://www.chess.com/article/view/pogchamps-chess)

首屆比賽，xQc 對上另一位實況主 moistCr1tikal。第六步，xQc 用馬吃掉對方的馬。對手卻把皇后一路往前推，吃掉了 xQc 國王旁邊的小兵。[[12]](https://www.chess.com/game/live/4977461657)[[13]](https://www.chess.com/news/view/chesscom-pogchamps-xqc-moistcr1tikal)

**將死。雙方各走六步，整盤棋就這麼下完了。**

六年後，觀眾又看到他從頭學一件事。這回他想自己做一款遊戲，讓玩家進城搜刮物資，再想辦法帶著東西逃出去。

12 月 8 日，xQc 畫了幾座島，把路和圓環也畫上去，交給 AI 助手 Claude 寫程式。他打開做遊戲用的 Roblox Studio，畫面裡有座紅橋橫跨海面。鏡頭拉遠，才看得到整座城。[[7]](https://www.youtube.com/watch?v=uaCyO5FRyyo)[[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)

從空中看，兩棟樓之間只隔了一小段路。**換成玩家，這段路得自己跑。** 他操控角色在城裡走了一趟，覺得這座城太大，玩起來不合他的心意。[[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)[[9]](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/)

後來他一口氣開了好幾個 Claude 對話，一個負責做車，另一個負責搭場景。這種能接下任務、自己操作工具的 AI 助手，叫做 AI 代理人（agent）。xQc 把他們當員工。[[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)[[9]](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/)

有個員工回報，已經測過遊戲裡的日夜變化。xQc 開玩笑說，員工居然跑去玩遊戲，給自己放了個假。[[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)

測試人員大概很想跟這位老闆談一談。

12 月 12 日，他在 X 上自嘲，要把這幾天學到的東西全拿出來試一試。學到了多少？他在括號裡寫了個「nothing」（什麼都沒學到）。他打算靠兩招做遊戲，對 AI 發飆（rageprompting），再叫一群 AI 分頭做事（swarming）。[[14]](https://x.com/xQc/status/2131734152277905910)

<blockquote class="twitter-tweet" data-dnt="true" data-lang="zh-tw" data-align="center" data-conversation="none"><p lang="en">I’m putting everything I’ve learned so far (nothing) to the test …</p>xQc（@xQc） · <a href="https://x.com/xQc/status/2131734152277905910">看 12 月 12 日的完整貼文</a></blockquote>

發飆很適合剪成短片。做工具的人要是只看這一段，可惜了。

## 工程師教他用 AI，也看他在哪裡卡住 {#guests}

我會先看 xQc 等電腦回應的那一段。

xQc 先用 Claude 做遊戲，後來也用了 OpenAI 的 Codex。在剪輯者 Alex 貼出的影片裡，xQc 提了個要求，大意是這樣。

**Codex 在做事的時候，能不能讓我一眼就看出來？** [[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)[[15]](https://x.com/alexmichael/status/2132223323379568853)

你大概也碰過。按下送出，畫面沒什麼動靜。再按一次，怕送出兩份。繼續等，又怕剛才根本沒按到。

12 月 14 日，Will DePue 看了片段，在 X 上建議 Codex 團隊找個人看完整場，把這些惱人的小麻煩找出來。[[16]](https://x.com/willdepue/status/2132282242487709881)

上午 10 點 20 分，兩天前還在問 xQc 是誰的 Tibo 回覆說，他正讓 AI 模型 Astra 看整場，挑出有意思的意見。[[6]](https://x.com/thsottiaux/status/2132299722757165320)

<figure class="xq-fig">
  <a class="portfolio-lightbox" data-type="image" data-gallery="xqc-ai-livestream" href="{{ '/assets/img/technical/xqc-ai-livestream/feedback.svg' | relative_url }}">
    <picture>
      <source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/xqc-ai-livestream/feedback-mobile.svg' | relative_url }}" width="400" height="588">
      <img src="{{ '/assets/img/technical/xqc-ai-livestream/feedback.svg' | relative_url }}" width="960" height="276" alt="xQc 想知道 Codex 是否在工作。Alex 剪出片段，Will 建議看整場，Tibo 回覆說已讓 Astra 整理意見。">
    </picture>
  </a>
  <figcaption>從 xQc 的疑問到 Tibo 請 AI 整理意見，這三則貼文記下了事情的經過。Codex 後來改了什麼，貼文裡沒說。</figcaption>
</figure>

工程師 Theo 也寫道，他看平常不寫程式的人怎麼用 AI 做東西，從這些直播裡學到很多。我覺得這就是直播比產品發表會好看的地方。發表會能挑最順的一次示範，直播連人傻等的那幾分鐘都留得下來。[[17]](https://x.com/theo/status/2132243357233779030)

那麼，誰真的連進去教 xQc？

一位是 Lauren Tan，網名 poteto。她參與開發的 React 編譯器，能幫網頁省下重複的計算。她也把自己請 AI 寫程式、查問題的方法整理成一套工具，叫 pstack。[[18]](https://ai.engineer/speakers/lauren-tan)

另一位是 Thariq Shihipar。他原本在做出 Claude 的 Anthropic 工作，11 月底宣布轉往 OpenAI。[[19]](https://x.com/trq212/status/2125675533761671405)

台灣時間 12 月 14 日早上 7 點 44 分，Thariq 發文說他正和 xQc、Lauren 一起直播。早上 7 點 51 分，Lauren 也引用了這則貼文。兩個人的名字都出現在 Alex 整理的教學短片裡。有人把 Thariq 的一段話算在 Tibo 頭上，Tibo 當天下午親自更正了。[[20]](https://x.com/trq212/status/2132260490281885932)[[21]](https://x.com/poteto/status/2132262051376721948)[[22]](https://x.com/alexmichael/status/2132289701050532012)[[23]](https://x.com/thsottiaux/status/2132383076655477167)

## 動作說不清楚，xQc 乾脆自己滾一圈 {#lesson}

如果要請 AI 做出騎士閃避攻擊的動作，你會怎麼形容？xQc 乾脆自己示範。

看 Alex 剪的[這一分鐘](https://x.com/alexmichael/status/2132327486491156502)。大約第 23 秒，xQc 在房間裡往前一滾。第 46 秒，換遊戲裡的騎士翻滾。照 Alex 的說明，xQc 用攝影機錄下自己的動作，請 Codex 把它放進遊戲。[[24]](https://x.com/alexmichael/status/2132327486491156502)

<blockquote class="twitter-tweet" data-dnt="true" data-lang="zh-tw" data-align="center" data-conversation="none"><p>第 23 秒看 xQc 本人，第 46 秒看遊戲裡的騎士。留意他們各往哪邊倒。</p>Alex（@alexmichael） · <a href="https://x.com/alexmichael/status/2132327486491156502">到 X 看翻滾短片</a></blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>

換成我，只寫「動作自然一點」，改完還得爭論什麼叫自然。有了示範，兩段影片停在同一個動作上，就能比一比，哪個部位先著地、身體往哪邊倒。至於程式有沒有逐格追蹤人體關節，光看片段看不出來。

想看兩位工程師怎麼教，打開 [Alex 剪的 10 分 48 秒教學](https://x.com/alexmichael/status/2132289701050532012)。下表把相關的章節兩兩放在一起，左欄是兩章各自的起點，用的是剪輯版的時間。右欄是我會邊看邊想的問題。

<table class="xq-time" aria-label="教學剪輯的章節與觀看重點">
  <tbody>
    <tr><th scope="row">00:30<br>01:26</th><td><strong>拿張參考圖，練習怎麼形容。</strong>喜歡的是輪廓、光線，還是材質？工具做得出你挑的畫風嗎？</td></tr>
    <tr><th scope="row">02:33<br>03:29</th><td><strong>先挑好玩的部分。</strong>美術先擺一邊，玩家會想把哪個動作再做一次？你知道怎麼形容那個感覺嗎？</td></tr>
    <tr><th scope="row">04:25<br>04:55</th><td><strong>分工和發飆。</strong>同時加人、改要求、再試一次，怎麼知道哪一招有用？</td></tr>
    <tr><th scope="row">05:51<br>06:44</th><td><strong>邊玩邊調，錄給 AI 看。</strong>重力能不能直接改？錄影停在哪一格，最看得出不對勁？</td></tr>
    <tr><th scope="row">07:08<br>08:04</th><td><strong>共用一份設計筆記。</strong>請 AI 做幾個粗略版本，哪些規則得一樣，才比得出差別？</td></tr>
    <tr><th scope="row">08:58<br>09:44</th><td><strong>把修正留下來。</strong>下次能不能照著檢查？改完以後，好玩嗎？</td></tr>
  </tbody>
</table>

想看他們聊到哪裡才給這些建議，可以換看 [24 分鐘精選](https://x.com/alexmichael/status/2132383025849590021)。03:55 是 Codex 的介面回饋，07:18 開始通話，13:17 看真人示範，16:42 回到遊戲裡看成果。[[25]](https://x.com/alexmichael/status/2132383025849590021)

## 車子老是開過頭，該怎麼跟 AI 說？ {#words}

假設你請 AI 做一款賽車遊戲。試玩的人開過頭了，抱怨「畫面上東西太多，我哪知道要往右轉？」

你可能會請 AI 把畫面清乾淨一點。還有個辦法，乾脆把指路的箭頭搬進遊戲裡。

Lauren 在直播後拿遊戲介面當例子，解釋為什麼多懂一個詞，有時候就多了一種講法。她用的詞是 **diegetic UI**。UI 是使用者介面（User Interface），diegetic 在這裡指遊戲裡的角色也能看到或聽到這些資訊。[[26]](https://x.com/poteto/status/2132279889122476512)[[27]](https://x.com/poteto/status/2132371862160347289)[[28]](https://unity.com/blog/video-game-ui-ux-basics)

拿賽車來說，螢幕上方的箭頭只有玩家看得到。換成路邊真的立一塊路牌，坐在車裡的角色也看得到。這塊路牌就符合 Lauren 說的做法。

兩者差在哪裡？**前面要是有輛大卡車，路牌可能被擋住，螢幕上方的箭頭可不會。**

這時候我會回頭問，玩家嫌畫面太擠，還是來不及轉彎？只顧著清畫面，說不定反而害他錯過路口。Lauren 也提醒，工程師有時候太早把做法講死，反而少試了別的可能。[[29]](https://x.com/poteto/status/2132373899623178489)

<figure class="xq-fig">
  <a class="portfolio-lightbox" data-type="image" data-gallery="xqc-ai-livestream" href="{{ '/assets/img/technical/xqc-ai-livestream/brief.svg' | relative_url }}">
    <picture>
      <source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/xqc-ai-livestream/brief-mobile.svg' | relative_url }}" width="400" height="540">
      <img src="{{ '/assets/img/technical/xqc-ai-livestream/brief.svg' | relative_url }}" width="960" height="472" alt="四種賽車需求中，右下角說清楚入彎前就得看懂方向，也容許 AI 先試兩種做法。">
    </picture>
  </a>
  <figcaption>同一個彎，四種提示詞，也就是給 AI 的指令。下排說清楚玩家得在入彎前看懂方向。右欄讓 AI 試兩種做法。我會先用右下角那一句。</figcaption>
</figure>

那麼，一開始要跟 AI 講到多細？直播當天稍早，兩位來賓在 X 上聊過這件事。

Thariq 碰到複雜的新專案，會先請 AI 反過來問他問題，把要做什麼寫成一份規格。接著做個能點的草稿，來回改過，再分段動工。[[30]](https://x.com/trq212/status/2132202069406994826)

Lauren 喜歡先跳過規格，趕快做出一個能讓她挑毛病的東西。她常常是邊做才知道自己要什麼。Thariq 接著補充，他說的規格，指的是一段想清楚才寫下來的指令。要做的事情越難說清楚，指令可能就得寫得越長。[[31]](https://x.com/poteto/status/2132243920314872156)[[32]](https://x.com/trq212/status/2132248324430610777)

我的分法很簡單。已經知道的，先寫。像「車子靠右行駛」這種規則，沒必要讓 AI 猜。至於路牌要多早出現，先讓我開一趟。

## 動手調車速，看看還剩幾秒能轉彎 {#corner}

教學剪輯走到 05:51，Lauren 建議做一個開發時用的調整選單，讓人邊玩邊改數值。想知道跳起來為什麼輕飄飄的，就把重力調大一點，再跳一次。[[22]](https://x.com/alexmichael/status/2132289701050532012)

換到賽車遊戲，假設車子一直維持同樣的速度。離彎道還有 30 公尺時，路牌出現在畫面上。車子每秒跑 10 公尺，30 除以 10，還有 3 秒就到彎道。**先別動路牌，把車速加倍看看。**

<div class="xq-lab" id="xq-corner" hidden>
  <p><strong>從路牌出現到入彎，還有多久？</strong></p>
  <label for="xq-speed">遊戲車速<span id="xq-v"></span></label>
  <input id="xq-speed" type="range" min="5" max="40" step="5" value="10">
  <label for="xq-distance">路牌出現時，離彎道多遠<span id="xq-d"></span></label>
  <input id="xq-distance" type="range" min="10" max="100" step="5" value="30">
  <output for="xq-speed xq-distance" aria-live="polite"><span id="xq-math"></span><strong id="xq-seconds"></strong></output>
  <button type="button" id="xq-reset">回到原來的車速和距離</button>
</div>

車速調到每秒 20 公尺，只剩 1.5 秒。想拿回原來的 3 秒，試試讓路牌在離彎道 60 公尺時就出現。

這是我出的例題。**距離除以車速，算出來的是從路牌出現到入彎有幾秒。** 至於玩家什麼時候注意到路牌、看懂以後還來不來得及轉，得找人玩才知道。

所以我會先問試玩的人，剛剛有沒有看到路牌？沒看到，就回去看錄影，查查是不是被卡車擋住了。看到了，也知道往右，方向盤一轉車子卻滑出去，下一輪我會查車子怎麼轉。光看「又撞牆了」這個結果，很容易整個下午都在改箭頭的顏色。

<div class="xq-lab">
  <p><strong>想自己試做一個彎？把這段交給 AI</strong></p>
  <p id="xq-prompt">請做一段賽車遊戲讓我試玩，只要一個彎。我想知道，新手能不能在入彎前看懂往哪轉。用同一段路、同一輛車，比較兩種方向提示，一種是路牌，另一種是螢幕上方的箭頭。每趟開始前讓我選一種，跑完可以換另一種。讓我調整車速，以及提示出現時車子離彎道有多遠。每趟記下提示種類、車速、距離和彎道方向。從起跑算起，記下提示第一次出現、玩家第一次轉向、車子到達彎道各是第幾秒。記下第一次往哪邊轉，入彎前沒轉就記「未轉向」。告訴我怎麼用同樣的設定再跑一次。先不用做完整賽道。需要真人試玩才知道的事，請列出來留給我測。</p>
  <button type="button" id="xq-copy" hidden>複製這段提示詞</button><span role="status" id="xq-status"></span>
</div>

<script>
(() => {
  document.querySelectorAll('.xq-fig a').forEach(link => {
    const source = link.querySelector('source');
    if (window.matchMedia(source.media).matches) link.href = source.srcset;
  });
  const el = name => document.getElementById('xq-' + name);
  const speed = el('speed');
  const distance = el('distance');
  const update = () => {
    const v = speed.valueAsNumber;
    const d = distance.valueAsNumber;
    el('v').textContent = speed.ariaValueText = '每秒 ' + v + ' 公尺';
    el('d').textContent = distance.ariaValueText = d + ' 公尺';
    const t = d / v;
    const rounded = Number(t.toFixed(2));
    el('math').textContent = d + ' 公尺 ÷ 每秒 ' + v + ' 公尺';
    el('seconds').textContent = (rounded === t ? '剩下 ' : '約剩 ') + rounded + ' 秒';
  };
  speed.addEventListener('input', update);
  distance.addEventListener('input', update);
  el('reset').addEventListener('click', () => {
    speed.value = speed.defaultValue;
    distance.value = distance.defaultValue;
    update();
  });
  update();
  el('corner').hidden = false;
  const copy = el('copy');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(el('prompt').textContent);
        el('status').textContent = '已複製提示詞';
      } catch {
        el('status').textContent = '請選取上方文字，手動複製';
      }
    });
  }
})();
</script>

程式可以記下路牌出現的時間。玩家什麼時候看懂，得另外問。

還有一個陷阱。讓同一個人再跑一次，他早就知道這裡要往右轉了。

我會把第一次玩的人隨機分成兩組，一組看路牌，一組看箭頭。兩組車速一樣，方向提示也在同樣的距離出現。第一圈先比一件事，**各組有幾成的人在入彎前，第一次就轉對方向？**

舉例來說，假設一組有 10 個人，6 個轉對、2 個轉錯、2 個沒轉。沒轉的也要算進總人數，所以是 10 個裡有 6 個轉對，六成。有人可能只是猜對了，跑完還要問他剛才看到了什麼。

第二圈再讓兩組交換，問哪一種順手。Roblox 的開發指南也建議，先把遊戲裡最好玩的那一小段做出來，找一小群人試玩。看得懂往哪轉，跟想不想再跑一圈，得分開問。[[33]](https://create.roblox.com/docs/get-started/strategies)

## 同樣每秒 60 格，為什麼偏偏入彎那一下卡？ {#frame-lab}

[Alex 貼出的 77 秒片段](https://x.com/alexmichael/status/2132997092037824806)裡，從第 7 秒附近聽，xQc 一口氣點了好幾道菜。螢幕空間反射、虛擬陰影貼圖、全域光照。簡單說，他連倒影、影子、光怎麼在場景裡反彈，都指定了想試的做法。[Lauren 轉貼時](https://x.com/poteto/status/2133112995723292804)打趣說，徒弟出師了。

換我坐在旁邊，會請他把剛才那個彎再開一次。假設 AI 加了倒影，路面漂亮多了。測試報告說，改前改後平均每秒都能畫 60 格。這就可以交件了嗎？

{% include evidence-lab.html topic="frame" %}

先把黑框移到最左邊。開頭 200 毫秒，甲碰上兩個慢格，乙一個也沒有。移到第 620 毫秒，兩邊都佔了 80 毫秒，甲的兩格分開，乙的兩格連在一起。把框拉回正中間，乙整段都在慢格裡。**同一份測試資料，只換玩家打方向盤的時刻，就能換一個答案。**

### 連第 95 百分位都一樣

我在兩組裡各放了 50 個 12 毫秒的畫格、10 個 40 毫秒的畫格。50 × 12 ＋ 10 × 40，剛好一千毫秒。把耗時從短到長排，第 95 百分位（常寫成 p95，這裡取第 60 × 95% ＝ 57 個）也都是 40 毫秒。排序時，剛好把我要找的東西丟掉了。哪幾格連在一起？

甲每五個快格跟一個慢格，乙把十個慢格放在第 300 到 700 毫秒之間。黑框切到一半的格子只算重疊的時間。乙有 400 毫秒連續出慢格，這期間仍有十格畫面，不能說它凍住了 400 毫秒。

這兩列是我排的畫格耗時，和 xQc 的遊戲實測無關。[Android 的畫格節奏說明](https://developer.android.com/games/sdk/frame-pacing)畫出了畫面送得忽快忽慢時，玩家怎麼看到停頓。真機還有顯示器更新節奏、排隊等著顯示的畫面。**框內慢格佔了多久，不能直接當成從按下按鈕到畫面反應的延遲。** 這裡挑 200 毫秒，是為了讓你移動框看差異。

### 我會把哪一段交給 AI 重跑？

我會在賽道上留一個存檔，車頭剛好對著彎前那盞路燈。請 AI 留下同一段方向盤輸入、車速、鏡頭路徑和版本編號。用同一台裝置、同一解析度，只切換倒影效果。兩版交替跑，第一次載入和熱身後的紀錄分開。

請它把每格開始與結束的時間、轉向輸入的時間用同一個時鐘記下來，附上逐格紀錄和對應影片。再把兩段影片停在路燈離開畫面的那一格，先看倒影有沒有突然消失，再看慢格是不是每次都擠在這裡。兩件事可能各自發生。

如果只有開倒影時才重現，我會先縮小到這一段，用效能分析工具看顯示晶片把時間花在哪裡。如果兩版都卡，先查兩版共用的工作。至於玩家轉不轉得過去，回到前面的試玩，保留第一次轉錯、沒轉的紀錄。把回放跑得再穩，也替不了第一次握手把的人。

這段影片和雨後倒影的觀察題，見 [POTETO CLUB 的遊戲手感更新](https://poteto-club.betterazalea.chatgpt.site/columns/game-feel/#update)。同一招也能拿來看團隊週報。試試[四起事故都還在，報表怎麼好看了 75%]({{ '/technical/all-code-is-slop-verification-evidence/' | relative_url }}#pr-lab)。本節資料查核於 2026 年 12 月 18 日。

## 帶回團隊，怎麼找出工具哪裡難用？ {#team}

如果 Codex 交給我改，我會重播 [xQc 等 Codex 回應的那兩分鐘](https://x.com/alexmichael/status/2132223323379568853)。從他送出指令那一秒開始，記下三件事。**他剛做了什麼？他以為接下來會怎樣？畫面上發生了什麼？**

指令幾點送出？工作幾點開始？工具什麼時候要求確認？拿這些紀錄跟錄影一比，就能查出工作還在排隊，還是 AI 早就停下來等人按確認。改完，換個沒看過示範的人做同一件事，看他能不能自己繼續。

要交給別人接手，我會把錄影、重現步驟、當時的設定和還沒驗過的地方放在一起。至於要不要多叫幾個 AI 助手，先看工作能不能拆。一個整理試玩紀錄，一個畫路牌，各自有東西可檢查。兩個同時改同一個彎道的判定，最後還得有人合起來重跑。

翻滾短片下方，Alex 還引用了自己一則提到「無限額度」的貼文。那是剪輯者的說法，光靠短片無法確認 xQc 的帳號有多少額度。[[24]](https://x.com/alexmichael/status/2132327486491156502)

Tibo 曾建議 xQc 把 AI 助手的數量上限調到 128。**39 秒後**，他又回了一則，提醒這樣會很快耗掉額度。這個上限不代表當時真的開了 128 個，更不能拿來估算省下多少時間。至於 Claude 畫面上那筆額外費用，光看數字也不知道這場直播是誰付了多少錢。[[34]](https://x.com/thsottiaux/status/2132327938427425201)[[35]](https://x.com/thsottiaux/status/2132328102026199477)[[8]](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)

至於發飆有沒有用，我在[上一篇的遊戲道具實驗]({{ '/technical/ai-prompt-intj/#rage-evidence' | relative_url }})裡，讓同一個模型修同一道題。一組只交代問題，一組多加幾句狠話，各跑五次。六個缺陷，兩組平均都修好 4.4 個。[每次的分數]({{ '/assets/downloads/ai-prompt-intj-pilot/results.json' | relative_url }})可以自己算。這一題沒看出差別。直播裡連工具和做法都換了，更難分得出來究竟是哪句狠話立了功。

如果試過還是說不清哪裡怪，可以參考 Lauren 在直播當天分享的兩個 pstack 指令。安裝這套工具後，`/reframe` 會幫你拆開同一句抱怨可能指的幾種問題，再教你用哪些詞分開講。`/sharpen` 則會追問，除了你和 AI 都點頭，還有什麼能證明這件事做對了？[[36]](https://x.com/poteto/status/2132280461514924209)[[37]](https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md)[[38]](https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/sharpen/SKILL.md)

## 換成一則外拍通知，怎麼知道改好了？ {#invite}

回到開頭那則群組通知。假設這週六要約朋友到河濱拍照，AI 幫你寫了這一段。

<div class="xq-note">
  <p><strong>原稿</strong><br>這週六我們一起去河濱拍晨光。記得帶腳架，沿途沒有商店，請先買好早餐。我們六點從捷運站一號出口出發，五點五十分在出口集合。</p>
  <p><strong>把集合時間移到第一行</strong><br>週六早上 5 點 50 分，捷運站一號出口集合。6 點準時出發，去河濱拍晨光。記得帶腳架，沿途沒有商店，請先買好早餐。</p>
</div>

改完，先別問朋友「這樣有沒有比較清楚？」把手機遞給他，問一句，**「你打算幾點到哪裡等我？」**

如果他說六點，集合和出發還是容易搞混。要是他反問「哪一站？」就更好了。

**兩版都漏了站名。** 這個答案得由我補上，不能讓 AI 猜。

有了這兩個線索，我就知道該怎麼請 AI 改了。

> 第一次來的人容易把出發時間當成集合時間。請先問我在哪一站集合，等我回覆，再把集合時間、站名和出口放在第一行。出發時間另外寫。

把你最近請 AI 寫的東西拿出來，也可以這樣試。想想看，讀完的人下一步要做什麼？找個沒看過原稿的人做一次，你就知道要從哪裡改起。

回到 xQc 那座城市。要是把鳥瞰圖放在會議室的大螢幕上，我大概也會忙著看火山。下次有人問我地圖做得怎麼樣，我想先借一下手把。

從這裡走到下一棟樓，要多久？

## 參考資料 {#sources}

原文查核於 2026 年 12 月 14 日。入彎實驗和新增的 77 秒短片查核於 12 月 18 日，來源連結附在該節。貼文時間採台灣時間，另用 FxTwitter 核對內文和時間。棋局核對 Chess.com 對局紀錄與賽報。早期試玩過程依兩篇報導交叉比對。影片導讀採用 Alex 的章節，另抽查教學、介面回饋和翻滾三支短片的畫面，未逐段核對整場直播。

- **[1]** [Chess.com｜xQc 的名字與電競經歷](https://www.chess.com/players/xqc)
- **[2]** [Tibo Sottiaux｜問起 xQc 是誰](https://x.com/thsottiaux/status/2131631435949961222)
- **[3]** [OpenAI Forum｜Tibo Sottiaux 與 Codex](https://forum.openai.com/en/public/events/codex-is-for-everyone-why-codex-matters-beyond-code-fa40puy7wi)
- **[4]** [xQc｜想做更複雜的東西，問 Tibo 能不能聊聊](https://x.com/xQc/status/2131722100394393608)
- **[5]** [Tibo Sottiaux｜回覆 xQc，請他傳私訊](https://x.com/thsottiaux/status/2131841555300585796)
- **[6]** [Tibo Sottiaux｜用 Astra 從直播找回饋](https://x.com/thsottiaux/status/2132299722757165320)
- **[7]** [xQc｜用 AI 做 Roblox 遊戲，第一集](https://www.youtube.com/watch?v=uaCyO5FRyyo)
- **[8]** [Stream Centric｜從城市草圖到換工具的直播紀錄](https://streamcentric.co/news/how-xqc-went-viral-bossing-around-ai-agents-while-building-a-roblox-game)
- **[9]** [Dexerto｜步行試玩與分頭開發的過程](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/)
- **[10]** [Streams Charts｜2022 年 Twitch 實況主觀看時數排行](https://streamscharts.com/news/top-twitch-streamers-2022)
- **[11]** [Chess.com｜從 Nakamura 指導 xQc 到 PogChamps](https://www.chess.com/article/view/pogchamps-chess)
- **[12]** [Chess.com｜xQc 對上 moistCr1tikal 的原始棋譜](https://www.chess.com/game/live/4977461657)
- **[13]** [Chess.com｜首屆 PogChamps 第六天賽報](https://www.chess.com/news/view/chesscom-pogchamps-xqc-moistcr1tikal)
- **[14]** [xQc｜預告要靠怒吼和群體分工做遊戲](https://x.com/xQc/status/2131734152277905910)
- **[15]** [Alex｜xQc 對 Codex 工作狀態的意見（約 2 分 17 秒）](https://x.com/alexmichael/status/2132223323379568853)
- **[16]** [Will DePue｜建議整理整場直播裡的小麻煩](https://x.com/willdepue/status/2132282242487709881)
- **[17]** [Theo｜從非開發者的操作中學習](https://x.com/theo/status/2132243357233779030)
- **[18]** [AI Engineer｜Lauren Tan 的工程背景與 pstack](https://ai.engineer/speakers/lauren-tan)
- **[19]** [Thariq Shihipar｜從 Anthropic 加入 OpenAI](https://x.com/trq212/status/2125675533761671405)
- **[20]** [Thariq Shihipar｜與 xQc、Lauren 一起直播](https://x.com/trq212/status/2132260490281885932)
- **[21]** [Lauren Tan｜轉引連線公告](https://x.com/poteto/status/2132262051376721948)
- **[22]** [Alex｜兩位工程師的教學剪輯與章節（約 10 分 48 秒）](https://x.com/alexmichael/status/2132289701050532012)
- **[23]** [Tibo Sottiaux｜更正被誤認的發言人](https://x.com/thsottiaux/status/2132383076655477167)
- **[24]** [Alex｜xQc 示範翻滾與遊戲畫面（約 1 分 3 秒）](https://x.com/alexmichael/status/2132327486491156502)
- **[25]** [Alex｜全場精選與章節（約 24 分 11 秒）](https://x.com/alexmichael/status/2132383025849590021)
- **[26]** [Lauren Tan｜多懂幾個概念，更容易說清楚想法](https://x.com/poteto/status/2132279889122476512)
- **[27]** [Lauren Tan｜用遊戲中的介面舉例](https://x.com/poteto/status/2132371862160347289)
- **[28]** [Unity｜玩家與遊戲角色各看得到哪些資訊](https://unity.com/blog/video-game-ui-ux-basics)
- **[29]** [Lauren Tan｜工程師也可能把做法限得太死](https://x.com/poteto/status/2132373899623178489)
- **[30]** [Thariq Shihipar｜複雜新專案從規格和互動草稿開始](https://x.com/trq212/status/2132202069406994826)
- **[31]** [Lauren Tan｜先做到能具體給意見](https://x.com/poteto/status/2132243920314872156)
- **[32]** [Thariq Shihipar｜補充規格在這裡的意思](https://x.com/trq212/status/2132248324430610777)
- **[33]** [Roblox 創作者文件｜最小可玩版本與小組試玩](https://create.roblox.com/docs/get-started/strategies)
- **[34]** [Tibo Sottiaux｜給 xQc 的多工設定建議](https://x.com/thsottiaux/status/2132327938427425201)
- **[35]** [Tibo Sottiaux｜緊接著提醒額度消耗](https://x.com/thsottiaux/status/2132328102026199477)
- **[36]** [Lauren Tan｜推薦兩個改寫提示詞的工具](https://x.com/poteto/status/2132280461514924209)
- **[37]** [pstack｜reframe 如何幫人找對詞](https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md)
- **[38]** [pstack｜sharpen 如何追問驗證方法](https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/sharpen/SKILL.md)
