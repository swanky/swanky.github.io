---
title: "追蹤 @poteto 只要一秒，我為什麼還用 GPT Sites 替她蓋了一座 576 頁的粉絲站？"
seo_title: "為什麼替 @poteto 做粉絲站？用 GPT Sites 蓋出零框架 576 頁 POTETO CLUB 的技術拆解與反方檢驗"
date: 2027-01-01
published: true
categories: [technical]
tags: [gpt-sites, chatgpt-sites, poteto, lauren-tan, web-architecture, verification, agentic-engineering]
layout: article
cover_image: /assets/img/linkedin/poteto-club-gpt-sites.jpg
cover_alt: "深鈷藍星空下，左側藍色發光動態卡片匯成溪流；右側胡桃木工作台與紫色絨面剪貼簿牆前，水手服少女右手用粉紅紙膠帶貼上發光白心航空明信片，左手握著黃銅放大鏡照向發光綠勾印章，牆上掛著小狗剪影吊牌與四張舞台拍立得，桌旁坐著戴淡紫眼鏡的馬鈴薯公仔。"
og_image: /assets/img/linkedin/poteto-club-gpt-sites.jpg
og_image_width: 1536
og_image_height: 1024
og_image_alt: "水手服少女在胡桃木檔案工作台前，將發光白心明信片貼上紫色剪貼簿牆，左手舉著放大鏡照向綠勾驗證印章。"
hero_image: true
use_glightbox: true
cta_context: agentic
related_posts:
  - poteto-pstack-trust-before-scale
  - poteto-work-handoff
  - all-code-is-slop-verification-evidence
description: "追蹤 @poteto 只要一秒，為什麼還用 GPT Sites 蓋一座 576 頁粉絲站？從十二年前的狗狗伏筆、零框架架構到三個真實破綻，一次拆開講。"
keywords: POTETO CLUB, GPT Sites, ChatGPT Sites, Lauren Tan, poteto, 零框架, 粉絲站, 靜態網站, 資料驗證, 技術人的浪漫, 史旺基
extra_head: |
  <link rel="stylesheet" href="/assets/css/poteto-club-article.css?v=20270101">
---

{% assign poteto_home = site.data.companion_sites.poteto.home %}

2026 年 12 月 15 日，Lauren Tan（[@poteto](https://github.com/poteto)）開了一場四個半小時的遊戲開發直播。

多數人點進去，是想看 React Compiler 的核心作者怎麼寫遊戲程式。但我翻到 **2 小時 56 分 58 秒**，停下來很久的不是某段演算法，而是一隻安安靜靜窩在她腿上的小狗。我在自己的筆記裡給那一格起了一個名字：「今天最淡定的測試員」。

後來為了回答「怎麼最快找到這隻狗」，我在自己用 GPT Sites 蓋的粉絲站 [POTETO CLUB]({{ poteto_home }}) 裡，照她聊發散草圖的習慣做了五種搜尋介面，接著又照她「重做一百次找到核心」的說法，把那五種全部砍掉，留成第六版——**一個點下去直達那一秒的連結**。

故事本來可以停在這裡。但我手癢，順手回去翻她十二年前寫在個人部落格 `no.lol` 上的舊文。結果在 [2014 年 11 月的 Ember.js 教學](https://www.no.lol/2014-11-21-ember-js-detecting-if-a-dom-element-is-in-the-viewport/)裡，她示範視窗偵測的元件名字就叫 `dog-card`；三年後，在 [2017 年 10 月的骨架載入教學](https://www.no.lol/2017-10-11-skeleton-screen-loading-in-ember-js/)裡，搜尋框裡預先填好的關鍵字正好叫 `puppy`。

這就是我寫這篇文章想回答的問題：**既然打開 X 按一下追蹤 `@poteto` 只要一秒，為什麼我還願意花力氣，替一位工程師蓋一座 576 頁（中英各 288 頁）的粉絲站？**

答案很簡單：沒有任何社群演算法，會幫你把 2026 年直播裡一秒的小狗，連回 2014 年程式碼裡的一張 `dog-card`。你可以先在下面這個小切換盒裡，自己感覺一下「在 X 上滑過三秒」跟「在站裡展開」到底差在哪裡。

<section class="pc-widget" id="pc-microscope" data-poteto-home="{{ poteto_home }}" aria-labelledby="pc-microscope-title">
  <div class="pc-widget-head">
    <span class="pc-eyebrow">先摸一下差別</span>
    <h3 class="pc-widget-title" id="pc-microscope-title">三秒的 X，十二年的站：三個真實瞬間對照</h3>
    <p class="pc-widget-sub">選一則真的發生在 @poteto 身上的小事，再切換左右兩個視角，看時間流跟座標系怎麼對待同一句話。</p>
  </div>
  <div class="pc-tabs" role="group" aria-label="選擇真實瞬間">
    <button type="button" class="pc-btn" data-story="white-heart" aria-pressed="true">一顆白心，兩個日期</button>
    <button type="button" class="pc-btn" data-story="two-letters" aria-pressed="false">改兩個字母推給 AI</button>
    <button type="button" class="pc-btn" data-story="three-dogs" aria-pressed="false">跨越十二年的三隻狗</button>
  </div>
  <div class="pc-mode-bar" role="group" aria-label="切換閱讀視角">
    <button type="button" class="pc-mode-btn" data-mode="feed" aria-pressed="true">在 X 上滑過（約 3 秒）</button>
    <button type="button" class="pc-mode-btn" data-mode="club" aria-pressed="false">在 POTETO CLUB 裡展開</button>
  </div>
  <div class="pc-stage">
    <div class="pc-card pc-card--feed" data-pc-card aria-live="polite">
      <div class="pc-badge-row">
        <span class="pc-badge pc-badge--feed" data-pc-badge>在 X 上滑過（約 3 秒）</span>
        <span class="pc-meta" data-pc-meta>2026-12-25 17:34 UTC · 只有三個英文字加一顆白心</span>
      </div>
      <p class="pc-quote" data-pc-quote>Merry Christmas everyone!! 🤍</p>
      <p class="pc-body" data-pc-body>滑過去按一顆愛心，三秒後就被下一則貼文淹沒。下星期根本不會想起這句話，也不會想到不同時區的人看到它的時候，已經是不同一天。</p>
      <a class="pc-link" data-pc-link href="{{ poteto_home }}columns/white-heart/" target="_blank" rel="noopener noreferrer">去看這篇互動明信片原本長怎樣 ↗</a>
    </div>
  </div>
  <div class="pc-widget-foot">三則案例全數來自 2027-01-01 實測可開啟的 POTETO CLUB 公開頁面與 no.lol 原文，沒有任何虛擬範例。</div>
  <noscript>
    <div class="pc-noscript-note">你的瀏覽器未啟用互動腳本：三個真實案例分別對應 <a href="{{ poteto_home }}columns/white-heart/">一顆白心，兩個日期</a>、<a href="{{ poteto_home }}columns/two-letters/">他只改了兩個字母</a> 與 <a href="{{ poteto_home }}columns/dog-card/">找狗狗，找到 2014 年</a>，正文第一節會完整展開。</div>
  </noscript>
</section>

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>追蹤帳號拿到時間流，蓋一座站拿到座標系。</strong>X 適合看三分鐘前的新鮮事；粉絲站替你把十二年來的演講、舊部落格、直播秒數與三字貼文釘在同一張桌面上，讓它們彼此認得出來。</li>
    <li><strong>技術人的浪漫，是替 React 核心工程師蓋一座零框架的站。</strong>全站 576 頁實測不載入 React、Next.js、Vue 或 Tailwind，只靠靜態網頁與瀏覽器原生模組，卻塞進 12 秒播放看門狗與不落地快取的站主字幕同步。</li>
    <li><strong>最高級的致敬不是寫吹捧文案，是拿她的紀律反審自己。</strong>我把 Lauren 主張的驗證觀念寫成 6 條自動檢查規則，連她的雙日提交表都親自拆帳，也在文內實跑抓出自己站上三處對不起來的日期。</li>
    <li><strong>最吸睛的亮點也是最大的破綻，所以我先拆開來補。</strong>用 GPT Sites 很方便，但封閉平台會有停機與資料落後風險；把純靜態核心、可下載資料檔跟平台功能切開，才能既享受對話建站的速度，又不把心血鎖死在單一主機裡。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">第一部｜為什麼追蹤一秒還不夠</span>
      <ol class="article-toc-items">
        <li><a href="#river-vs-room">追蹤拿到時間流，蓋站拿到座標系</a></li>
        <li><a href="#three-generations">從暗黑馬鈴薯到薰衣草手帳：我怎麼沒把它做成說明書</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">第二部｜給 React 核心工程師蓋一座零框架的站</span>
      <ol class="article-toc-items">
        <li><a href="#zero-framework">576 頁不用框架，還塞進看門狗與站主專屬字幕</a></li>
        <li><a href="#fan-linting">拿她自己的工程紀律，反過來審我自己</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">第三部｜最吸睛的亮點，剛好也是最大的破綻</span>
      <ol class="article-toc-items">
        <li><a href="#the-cracks">三把朝我飛來的刀，以及我怎麼留住驚喜又補好縫</a></li>
        <li><a href="#your-own-site">如果你也想用 GPT Sites 蓋一座自己的站</a></li>
        <li><a href="#closing">在演算法把昨天沖走之前，幫喜歡的東西留一張椅子</a></li>
        <li><a href="#references">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 追蹤拿到時間流，蓋站拿到座標系 {#river-vs-room}

先說清楚，這不是在勸你退追蹤 `@poteto`。看她即時的吐槽、剛發的新專案、或者跟朋友在留言區鬥嘴，X 無可取代。

問題在於，社群媒體天生是一條河。水一直往前流，今天覺得好笑或受用的片段，下週再想翻出來跟別人討論，只剩模糊印象。更別說一位工程師十幾年來散落在個人部落格、GitHub、技術年會、直播回放跟上千則串文裡的作品，在單一平台上根本湊不成同一個人的全貌。

我之前在個人網站上陸續寫過幾篇讀她的筆記，從 [信任比規模更早該想清楚]({{ '/technical/poteto-pstack-trust-before-scale/' | relative_url }}) 到 [怎麼把工作交接給 AI]({{ '/technical/poteto-work-handoff/' | relative_url }})。寫到後來我發現，單篇部落格文章裝不下那些「太小、不夠寫成專文，但捨不得讓它沉底」的瞬間。

舉三個最讓我開心的例子。

第一個是 [《一顆白心，兩個日期》]({{ poteto_home }}columns/white-heart/)。2026 年聖誕節那天，世界協調時間 `17:34`，Lauren 只發了三個字加一顆愛心：`Merry Christmas everyone!! 🤍`。如果我照傳統整理站的寫法，這則貼文根本不值得收錄。但我把它做成一張手寫向量圖的航空明信片，讓讀者自己切兩組城市：倫敦 `12/25 17:34` 對上台北 `12/26 01:34`，已經跨了一天；切到孟加拉達卡 `12/25 23:34` 對上緬甸仰光 `12/26 00:04`，兩座鄰近城市只差 **30 分鐘**，卻剛好站在聖誕夜與隔天的午夜線兩邊。明信片底下再接一道生活題：國外服務寫「優惠到 1 月 4 日」卻沒標時區，台北時間 1 月 5 日早上還算數嗎？三個字的聖誕祝福，就這樣變成一堂不會忘記的時區課。

第二個是 [《他只改了兩個字母，就想把工作交給 AI》]({{ poteto_home }}columns/two-letters/)。起因是四句拌嘴：Lauren 先在 X 寫了五個字 `you should rewrite that code`，同在 Grok Bot 團隊的同事 Evan Bacon 回了一串 `You / Yot / Bot`，只換兩個字母就把工作順手推給機器人；約 26 秒後 Lauren 回他 `i meant you specifically`，對方只好照她自介裡的頭銜認命回 `yes m'lord`。我在站裡把這四句話做成三顆鍵帽的小互動（點兩下就會把 `You` 變成 `Bot`），下面再放一道跟她工作交接文章呼應的題目：信箱收到兩封確認信，到底算訂到幾張票？讀者按完笑一笑，順手就把「別只看通知、要回去查主紀錄」這件事記住了。

<div class="pc-gallery pc-gallery--3">
  <figure class="pc-shot">
    <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/white-heart.webp' | relative_url }}">
      <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/white-heart.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB《一顆白心，兩個日期》實機畫面，右側呈現倫敦與台北航空條紋明信片與白色愛心圖案">
    </a>
    <figcaption><b>三個字變明信片</b>：點一下切城市，還能直接匯出這張航空明信片。</figcaption>
  </figure>
  <figure class="pc-shot">
    <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/two-letters.webp' | relative_url }}">
      <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/two-letters.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB《他只改了兩個字母》實機畫面，顯示 You 變成 Bot 的三顆互動鍵帽與四句 X 對話">
    </a>
    <figcaption><b>26 秒的鬥嘴變鍵帽</b>：點兩下把 You 換成 Bot，順便考你收到兩封信算幾張票。</figcaption>
  </figure>
  <figure class="pc-shot">
    <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/dog-card.webp' | relative_url }}">
      <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/dog-card.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB《找狗狗，找到 2014 年》實機畫面，將 2026 直播、2017 puppy 與 2014 dog-card 並排展示">
    </a>
    <figcaption><b>十二年三隻狗同框</b>：2026 直播、2017 範例與 2014 舊文排在同一個畫面上。</figcaption>
  </figure>
</div>

第三個就是開頭那隻狗。除了 [《找狗狗，找到 2014 年》]({{ poteto_home }}columns/dog-card/) 之外，我還把整個找法做成 [《狗狗在哪裡？同一個需求，五種做法》]({{ poteto_home }}columns/find-the-dog/)——五個花俏的搜尋原型排開，最後一格乾脆把介面刪到只剩一行連結。做過產品的人看到第六版通常會心一笑：有時候最好的互動，就是別擋在用戶跟答案之間。

把這幾件事擺回最初的問題來看，追蹤帳號跟蓋一座站，本來就不是二選一，而是兩種完全不同的用法。

<figure class="pc-diagram">
  <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/diagrams/poteto-club-gpt-sites-timeline-vs-club.svg' | relative_url }}">
    <picture>
      <source media="(max-width: 640px)" srcset="{{ '/assets/img/diagrams/poteto-club-gpt-sites-timeline-vs-club-mobile.svg' | relative_url }}" width="440" height="1100">
      <img src="{{ '/assets/img/diagrams/poteto-club-gpt-sites-timeline-vs-club.svg' | relative_url }}" width="980" height="564" loading="lazy" alt="對照圖：左欄顯示只追蹤 @poteto 社群帳號屬於時間流，動態沉底、難找十二年前舊文、圖表不易比對；右欄顯示 POTETO CLUB 屬於座標系，收進 288 頁中文目錄、跨年連回 2014 舊文、拆帳比對數據並保留查核日期。">
    </picture>
  </a>
  <figcaption>圖一．自製示意圖，依據 2027-01-01 實測 POTETO CLUB 全站 288 頁中文目錄、三條入場路線與專欄內容整理。時間流負責快，座標系負責留。</figcaption>
</figure>

## 從暗黑馬鈴薯到薰衣草手帳：我怎麼沒把它做成說明書 {#three-generations}

很多人聽說我用 ChatGPT 的 [ChatGPT Sites（簡稱 GPT Sites）](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites) 蓋站，第一句會問：「那你有沒有把第一版醜的刪掉？」

我沒有刪。你現在點進站裡，依然可以打開 [V1 首頁]({{ poteto_home }}v1/) 跟 [V2 動態誌]({{ poteto_home }}v2/)。留著它們，是因為這三代改版剛好記錄了我怎麼從「做一個工程師作品清單」，慢慢長成「做一本真的會翻的手帳」。

- **V1（深黑底＋紫色眼鏡馬鈴薯）**：典型工程師第一版。黑底 `#101015`、資訊整齊，還畫了一隻戴淡紫眼鏡的馬鈴薯吉祥物。問題是它長得太像個人簡歷網站，訪客看兩眼資料就走了，感覺不到為什麼我喜歡這個人。
- **V2（暗黑單頁動態誌）**：加入官方 X 嵌入與即時感，但畫面依然偏硬，而且社群嵌入卡片在手機上常跟著第三方載入速度忽快忽慢。
- **V3（現行首頁，薰衣草紙膠帶手帳）**：整座站換成奶油白 `#fffdff` 與淡薰衣草色，把演講、專欄與 7 張「今日開抽小卡」做成貼了粉紅紙膠帶的拍立得剪貼簿。頁面上方放了一塊寫著「非官方粉絲站」的貼紙，底下給新訪客三條路線：10 分鐘認識她、看她怎麼跟 AI 協作、或者直接挑一支影片練英文跟讀。

<div class="pc-gallery pc-gallery--3">
  <figure class="pc-shot">
    <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/v1.webp' | relative_url }}">
      <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/v1.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB 第一代首頁截圖，深黑色背景搭配紫色眼鏡馬鈴薯插畫與基礎個人簡介">
    </a>
    <figcaption><b>第一代（/v1/）</b>：深黑底與紫色眼鏡馬鈴薯，典型的工程師初版資料庫。</figcaption>
  </figure>
  <figure class="pc-shot">
    <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/v2.webp' | relative_url }}">
      <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/v2.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB 第二代動態誌截圖，深色介面加上亮萊姆色強調與時間線動態牆">
    </a>
    <figcaption><b>第二代（/v2/）</b>：改走單頁動態誌與時間線，開始把重點拉回持續追蹤。</figcaption>
  </figure>
  <figure class="pc-shot">
    <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/v3.webp' | relative_url }}">
      <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/v3.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB 第三代現行首頁截圖，奶油白與薰衣草色剪貼簿版面、紙膠帶拍立得與今日開抽小卡">
    </a>
    <figcaption><b>第三代（現行首頁）</b>：換成紙膠帶手帳風，一進來就能抽卡片、選入場路線。</figcaption>
  </figure>
</div>

好玩的是，這座站後來自己長出了延伸房間。當我整理 Lauren 的演講與技術觀點時，常遇到跟她對話或並置讀起來特別有意思的其他創作者，於是站裡又多了一個 [TECH IDOL CLUB]({{ poteto_home }}tech-idol-club/) 雜誌區：除了 Lauren Tan，還收了 Lydia Hallie、Cassidy Williams、Shreya Shankar、Matt Pocock 一共五位技術創作者，外加三期把兩個人放在同一張桌面上對讀的雙人特輯（`VOL-01` 到 `VOL-03`）。

<figure class="pc-figure-single">
  <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/tech-idol-club.webp' | relative_url }}">
    <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/tech-idol-club.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO CLUB 內的 TECH IDOL CLUB 雜誌頁截圖，展示五位技術創作者的拍立得卡片與雙人對照特輯入口">
  </a>
  <figcaption>從一個人出發，順手把同頻的五位技術創作者收成一本可翻頁的雙人對照誌。這就是蓋自己的站才有的自由度：不必等誰開分類，覺得該擺在一起的就擺在一起。</figcaption>
</figure>

到了 2027 年 1 月 1 日我回頭盤點全站地圖（`sitemap.xml`），才發現這座原本只想存幾篇文章的小房間，已經長到 **576 個網址**——中文 288 頁，英文完整鏡像 288 頁。拆開中文這 288 頁來看，裡頭裝著：

- **141 筆公開作品頁**（34 篇文章、19 場演講、87 個專案，加 1 場已公布的 [React Miami 2027](https://www.reactmiami.com/) 活動預告）
- **98 間單獨影片放映室**（含雙語導讀與跟讀節奏），加 5 頁 [POTETO English]({{ poteto_home }}english/) 動畫練習頁
- **20 篇互動或拆解專欄**，加 2 場長直播的逐段時間碼筆記（16 段軟體工廠直播、31 段遊戲開發直播與 10 張定格）
- **10 頁 TECH IDOL CLUB**，以及獨立保留的 V1、V2、實驗室、來源方法、時間軸與站內導覽頁

如果這是一本產品說明書，大概寫到這裡就該開始列功能表了。但對工程師來說，這座站最讓我嘴角上揚的伏筆，其實藏在「檢視原始碼」裡。

## 576 頁不用框架，還塞進看門狗與站主專屬字幕 {#zero-framework}

Lauren Tan 是 [React Compiler 1.0](https://react.dev/blog/2025/10/07/react-compiler-1) 的核心開發者之一。照理說，替她做一座將近六百頁的雙語互動站，選 React 或 Next.js 是最順理成章的事。

但我反過來做了一個帶點惡趣味、又非常務實的決定：**整座 POTETO CLUB 不裝 React、不裝 Next.js、不裝 Vue，也不裝 Tailwind。**

這不是憑感覺說的。2027 年 1 月 1 日我用無頭 Chrome 實測站上 15 個主要頁面與 390px 手機畫面，檢查結果全部一致：前端框架偵測為零（`react: false`、`next: false`、`vue: false`、`tailwind: false`），沒有任何破圖，沒有任何瀏覽器腳本報錯，手機橫向捲動寬度剛好等於螢幕寬度（`390px`）。

沒有框架，那首頁抽卡、98 間影片放映室、互動明信片跟站主私密字幕是怎麼跑起來的？靠的是四層分得很乾淨的拼裝：

<figure class="pc-diagram">
  <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/diagrams/poteto-club-gpt-sites-architecture-layers.svg' | relative_url }}">
    <picture>
      <source media="(max-width: 640px)" srcset="{{ '/assets/img/diagrams/poteto-club-gpt-sites-architecture-layers-mobile.svg' | relative_url }}" width="440" height="720">
      <img src="{{ '/assets/img/diagrams/poteto-club-gpt-sites-architecture-layers.svg' | relative_url }}" width="1020" height="300" loading="lazy" alt="四層架構圖：第一層為 576 頁純靜態中英雙語網頁，不裝前端框架；第二層為瀏覽器原生模組，執行小卡、12 秒播放看門狗與 6 條規則檢查；第三層為可整包下載的標準格式資料；第四層以虛線框標示 GPT Sites 站主登入字幕，斷線時自動退回本機模式。">
    </picture>
  </a>
  <figcaption>圖二．自製示意圖，依據 2027-01-01 實測 POTETO CLUB 全站 576 頁、無頭 Chrome 框架檢查與 club.js、screening.js、watch.js、lab-engine.js 原始碼繪製。</figcaption>
</figure>

拆開裡面最有趣的三支原生 JavaScript 模組，你會看見一種很老派、但我非常喜歡的工程脾氣：

1. **首頁開起來不用等伺服器（`club.js`）**：首頁 HTML 裡直接嵌了一塊資料種子（`<script type="application/json" id="seed">`），裡頭預先放好 **55 則** X 貼文快照與 **141 筆**作品索引。開頁那一瞬間就能篩選、搜尋、抽今天的 7 張小卡，全部狀態存在你的瀏覽器本機；等頁面上線後，它才在背景補抓 `/v2/feed.json` 的 5 則動態，跟種子合併去重成 60 則。就算背景檔失敗，畫面照樣能用。
2. **不相信播放器嘴上說的「播放中」（`screening.js`）**：98 間 [原片放映室]({{ poteto_home }}videos/) 沒有一開始就塞滿沉重的 YouTube、Twitch 或 X 嵌入框，而是等你真的按播放才載入。更龜毛的是裡頭藏了一支 **12 秒看門狗**：有些第三方嵌入元件會回報「正在播放」，其實畫面早就被地區限制或瀏覽器擋住卡死了。看門狗不聽狀態文字，直接盯著播放秒數有沒有連續往前走（`seconds > previous && seconds - previous <= 2`）；12 秒內沒真的前進，就主動跳出備援提示，讓讀者直接點開原始影片。
3. **只把 GPT Sites 的後端用在真正需要它的地方（`watch.js`）**：我自己常拿 Lauren 的技術演講練英文聽力，想在手機跟電腦都能開自己的完整雙語字幕，但又不想把私人筆記跟受版權限制的字幕檔直接公開在靜態網址上。這時候 GPT Sites 內建的 ChatGPT 登入（`/signin-with-chatgpt`）跟站內接口（`/api/listening`）就派上用場了——只有站主本人登入才讀得到完整字幕，而且程式**刻意拒絕把受保護字幕存進瀏覽器離線快取**，避免留在本機外流。那一般訪客打開同一頁會壞掉嗎？不會。畫面自動退回公開的時間軸導讀，還支援你自己拉本機的 SRT、VTT 或 TXT 字幕檔（上限 32 MB）進來配片跟讀。

依 [OpenAI 官方 ChatGPT Sites 說明](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)（2027-01-01 查核），透過 ChatGPT 或 Codex 建置與修改網站會計入 Codex 使用額度，每座站最多提供 10 GB 內建資料庫，個人帳號的預設網址還會配一組隨機識別碼——你看到的 `betterazalea` 就是這樣來的。很多人拿到這種平台，會順手把所有狀態全綁進平台資料庫；我刻意反著走：能靜態的就靜態，只有跨裝置私密字幕才碰平台權限。這個選擇，到了文章第三部會救這座站一命。

## 拿她自己的工程紀律，反過來審我自己 {#fan-linting}

如果這座站只做到這裡，它大概就是一座「做工很細的粉絲站」。真正讓它變成技術人浪漫的，是我做了一件對追星來說有點煞風景的事：**拿 Lauren 自己的工程紀律，反過來審查我自己寫的每一筆粉絲紀錄。**

Lauren 在 AI Engineer CODE 2026 有一場很出名的演講 [《All Code Is Slop (Except Mine)》](https://ai.engineer/code/2026/talks/lauren-tan)（我之前也寫過[一篇拆解它背後的驗證觀念]({{ '/technical/all-code-is-slop-verification-evidence/' | relative_url }})）。她反覆強調一件事：人跟 AI 寫出來的東西都很容易夾帶自信滿滿的錯，真正能擋住失誤的，不是靠「提醒自己小心一點」，而是把規格寫成跑得動的確定性檢查。

所以我替 POTETO CLUB 寫了一個 [POTETO 實驗室]({{ poteto_home }}labs/)，核心是一支只有 **126 行**的原生模組 `lab-engine.js`。裡面裝了 **6 條**專門修理我自己「追星濾鏡」的規則，配 **12 組**對照範例，在 Node 24.22.3 上實跑一次花 **5.48 毫秒**，結果連同 SHA-256 雜湊存進公開的 `lab-results.json` 讓任何人查帳。

<figure class="pc-figure-single">
  <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/technical/poteto-club-gpt-sites/labs.webp' | relative_url }}">
    <img src="{{ '/assets/img/technical/poteto-club-gpt-sites/labs.webp' | relative_url }}" width="1280" height="800" loading="lazy" alt="POTETO 實驗室實機畫面，顯示 6 條驗證規則、12 組範例測試與 5.48 毫秒通過摘要">
  </a>
  <figcaption>連追星都寫驗證規則：哪筆漏了原文網址、把分岔算成原創、或者把本人說法寫成本站實測，都會被這支 126 行的小引擎直接擋下來。</figcaption>
</figure>

同一股較真的脾氣，也延續到我寫她的深度專欄裡。很多人以為粉絲站就是把偶像說的每句話都當成標準答案，但我反而覺得，**認真對她的作品對帳，才是最尊重一位工程師的方式**：

- 在 [《新來的工程經理，能直接改 main 嗎？》]({{ poteto_home }}columns/grok-manager/)裡，Lauren 連續兩天（12/29 與 12/30）貼出團隊的 Velocity 提交統計圖。多數人看一眼總數就過去了，我把兩張圖逐日對照，算出總數多出來的 **732 筆**其實是 `875 + 377 − 520 = 732`，順手還抓出同一天 `12/28` 的數字隔天從 `589` 跳成 `966`，而原貼文並沒有解釋多出來的 377 筆是補算還是重跑。對帳發現有缺口，就老實寫「原貼文沒交代」，不替她腦補理由。
- 在 [《Grok 5 怎麼做出這片海？》]({{ poteto_home }}columns/potetolang/)裡，我把她展示的四段 60 fps 3D 畫面全部拆開，數完 **6,744 格**，還讀了二進位流體快取檔頭 `LQS1`，發現背後其實是用 10 Hz、12 Hz、30 Hz 預算好的模擬快取再內插成 60 fps 播放。文章收尾我也老實招認：我當下測的環境缺 WebGPU，所以沒有辦法在任意電腦上實證即時 60 fps 的表現。

下面這個現場檢查台，直接把 `lab-engine.js` 最常擋下的三種追星毛病搬進來——外加**第四題**：我 2027 年 1 月 1 日動手寫這篇文章時，反過來掃 POTETO CLUB 正式站，當場抓到**我自己站上的一個真實破綻**。點點看每一題，再切左右按鈕看修法。

<section class="pc-widget" id="pc-linter" data-poteto-home="{{ poteto_home }}" aria-labelledby="pc-linter-title">
  <div class="pc-widget-head">
    <span class="pc-eyebrow">現場實跑規則</span>
    <h3 class="pc-widget-title" id="pc-linter-title">連追星都寫檢查程式：三條規則 ＋ 一處我自己站上的真實抓包</h3>
    <p class="pc-widget-sub">先挑一個案例，點看「容易寫歪的版本」怎麼被擋下，再切到「套上規則後的修法」。第四題是我今天親手抓到自己的縫。</p>
  </div>
  <div class="pc-tabs" role="group" aria-label="選擇檢查案例">
    <button type="button" class="pc-btn" data-case="fork" aria-pressed="true">1. 把 Fork 算原創</button>
    <button type="button" class="pc-btn" data-case="event-date" aria-pressed="false">2. 活動日當發表日</button>
    <button type="button" class="pc-btn" data-case="self-report" aria-pressed="false">3. 本人說寫成實測</button>
    <button type="button" class="pc-btn" data-case="live-crack" aria-pressed="false">4. 今天抓到自己破綻</button>
  </div>
  <div class="pc-mode-bar" role="group" aria-label="切換檢查前與修正後">
    <button type="button" class="pc-mode-btn" data-mode="bad" aria-pressed="true">先看容易寫歪的版本</button>
    <button type="button" class="pc-mode-btn" data-mode="good" aria-pressed="false">套上規則後的修法</button>
  </div>
  <div class="pc-stage">
    <div class="pc-card pc-card--bad" data-pc-card aria-live="polite">
      <div class="pc-badge-row">
        <span class="pc-badge pc-badge--bad" data-pc-badge>規則攔下：不能把分岔算成原創</span>
        <span class="pc-meta" data-pc-meta>測試項目：作品索引 · poteto/react</span>
      </div>
      <p class="pc-quote" data-pc-quote>收錄：Lauren Tan 原創開源專案「react」</p>
      <p class="pc-body" data-pc-body>追星最常犯的錯就是灌水：看到偶像的 GitHub 上有某個超大專案，就順手寫進「代表作」清單，讓作品數字看起來更驚人。</p>
      <div class="pc-rule-box">
        <span class="pc-rule-code" data-pc-rule-code>fork-not-original</span>
        <span data-pc-rule-text>lab-engine.js 檢查紀錄的 fork 屬性：只要 repo 是分岔副本，就禁止貼上「原創作品」標籤。POTETO CLUB 全站 87 個專案裡有 27 個是 fork，預設全部收起，不拿去撐門面。</span>
      </div>
      <a class="pc-link" data-pc-link href="{{ poteto_home }}labs/" target="_blank" rel="noopener noreferrer">去 POTETO 實驗室看這條規則 ↗</a>
    </div>
  </div>
  <div class="pc-widget-foot">前三個案例對應 POTETO CLUB 的 lab-engine.js 實際測試資料；第四個案例為 2027-01-01 實查正式站首頁、/v2/feed.json 與 /sources/ 所得之真實日期差異。</div>
  <noscript>
    <div class="pc-noscript-note">你的瀏覽器未啟用互動腳本：完整規則請直接查看 <a href="{{ poteto_home }}labs/">POTETO 實驗室</a>，第四題的日期差異會在下一節正文完整拆解。</div>
  </noscript>
</section>

## 三把朝我飛來的刀，以及我怎麼留住驚喜又補好縫 {#the-cracks}

寫到這裡，如果我就這樣拍拍手收尾，這篇文章其實會有三個非常明顯的破綻。更尷尬的是，**這三個破綻幾乎都長在前面最吸睛的亮點上面**。我乾脆自己坐到對面，拿最嚴厲的挑刺角度，一把一把把刀插回來，再看看能不能留住原本的驚喜，把縫補好。

### 第一刀：AI 都能一鍵生 576 頁了，你這不就是高級版的 AI 灌水嗎？

這刀最痛，因為 Lauren 自己才剛講完 *All Code Is Slop*。用 GPT Sites 把頁數衝到 576 頁，聽起來的確很像「AI 幫我灌出一座看起來很厲害的巨站」。

我不打算否認 AI 的功勞。沒有 GPT Sites 和對話式迭代，我根本不可能在業餘時間把全站做完中英雙語 288 對 288 鏡像，也不會從 V1 一路改到 V3。

但我替這件事劃了一條很硬的判準：**速度來自 AI，作品是不是灌水，看的是你有沒有把不該留的東西刪掉。**

你點開 POTETO CLUB 看一下那些「沒做」或「藏起來」的決定：87 個公開專案裡，27 個 fork 預設藏起來不充數；找狗狗做到第五個原型時，第六版直接砍成一個連結；沒環境驗 WebGPU 就白紙黑字寫「沒測到」；連站上三代改版都留著讓你看它一開始有多陽春。**技術人的浪漫，不是用 AI 一口氣生出五百頁，而是明明一口氣生得出五百頁，還願意親手把水分擰乾。**

### 第二刀：你在站裡寫「關掉畫面，誰還能接手這座島？」，自己卻把站蓋在 `chatgpt.site` 上！

這是最諷刺的一刀，直接打在「用 GPT Sites 蓋站」這個最大賣點上。

我自己在站上寫過一篇 [《關掉畫面，誰還能接手這座島？》]({{ poteto_home }}columns/autonomous-worlds/)，聊自主世界如果底層平台收攤，上面的心血怎麼辦。結果 POTETO CLUB 自己的網址就是 `poteto-club.betterazalea.chatgpt.site`。明天萬一 OpenAI 改規則、收掉免費額度、甚至調整隨機網域格式，我前面講得再浪漫，整座島不就一起沉了？

這就是為什麼我在上一節硬是要用**零框架純靜態**。它不是為了炫技，是為了留逃生門。我乾脆把整個站切開成兩半，拿放大鏡點給你看——明天 GPT Sites 真的停機，哪一半原封不動帶得走，哪一半會真的斷掉：

<figure class="pc-diagram">
  <a class="portfolio-lightbox" data-gallery="poteto-club-gpt-sites" href="{{ '/assets/img/diagrams/poteto-club-gpt-sites-portability-split.svg' | relative_url }}">
    <picture>
      <source media="(max-width: 640px)" srcset="{{ '/assets/img/diagrams/poteto-club-gpt-sites-portability-split-mobile.svg' | relative_url }}" width="440" height="870">
      <img src="{{ '/assets/img/diagrams/poteto-club-gpt-sites-portability-split.svg' | relative_url }}" width="980" height="464" loading="lazy" alt="對照圖：左欄以綠色實線列出 GPT Sites 停機後仍可帶走的三類核心資產：576 頁純靜態與原生程式、141 筆開放格式資料與練習包、141 筆原始出處連結；右欄以紅色虛線列出會中斷的三類依賴：站主登入私密字幕、預設網域與對話部署、以及靜態快照更新延遲。">
    </picture>
  </a>
  <figcaption>圖三．自製示意圖，依據 2027-01-01 實測 POTETO CLUB 公開下載檔（content.json、feed.xml、react-miami-2027.ics、poteto-pstack-kit.zip）、watch.js 權限降級邏輯與 ChatGPT Sites 官方說明整理。</figcaption>
</figure>

你現在打開站上的 [來源與方法]({{ poteto_home }}sources/)，可以直接把整份 `content.json`（約 165.8 KB）、`lab-engine.js`、RSS 訂閱檔 `feed.xml`、行事曆檔 `react-miami-2027.ics` 跟 `poteto-pstack-kit.zip` 練習包全部抓回家。就算明天沒有 GPT Sites，這 576 頁靜態檔丟上 GitHub Pages 或你桌上的硬碟就能原樣開起來；會斷的只有那條虛線框裡的站主私密字幕、隨機網域跟對話一鍵發布。連你正在讀的這座個人主站，我也寫了自動測試盯住全站文章與腳本不得寫死 `.chatgpt.site` 網址，統一從同一份設定檔引用——哪天真的要搬家，改一行設定就能讓整站連結一起換過去。**借平台的快來蓋房子，但把房契跟鑰匙留在標準格式裡**——這是唯一能同時保留驚喜又補好風險的做法。

### 第三刀：你吹自己很注重查核日期，結果我今天一掃就抓到裂縫——而且追一位工程師追十二年，不會太越界嗎？

這刀分成兩半，每一半都得老實接招。

先說日期裂縫。就在今天（2027 年 1 月 1 日），我寫程式掃 POTETO CLUB 正式站時，抓到三處對不起來的時間戳記：首頁內嵌快照已經更新到 `2027-01-01 08:06`，`/sources/` 裡的 GitHub 來源卡寫著 `核對 2026-12-27`，但 `/v2/feed.json` 的檢查時間停在 `2026-12-12`，而 `/sources/` 頁尾還掛著 `LAST CHECKED 2026.12.11`。

如果我為了面子，動筆前偷偷把它改齊再裝作沒事，那就違背了我自己在站裡寫的 [《早上八點，Lauren 的新貼文真的上線了嗎？》]({{ poteto_home }}columns/did-it-publish/)。那篇文的核心正是：**排程停了或還沒更新，就該老實露出舊日期，絕不靠假綠燈騙人。**

這也提醒了所有靜態整理站的站主一件殘酷的事：你永遠追不上原帳號的即時性。補這個破綻的方法，不是硬寫一個每分鐘爬 X 的脆弱腳本，而是把分工定死、把每一份檔案各自的最後核對日期攤開來——要看三分鐘前的新鮮事，去 X；要查十二年來的作品脈絡與可重跑實驗，來這座站。

再說另一半：替一位在世的工程師做粉絲站，邊界在哪裡？

這是我從第一天就畫死的三條紅線：

1. **只收公開作品，不碰私人生活。** 站裡 141 筆索引全部指向她的部落格、GitHub、公開演講與公開貼文。就連那張聖誕節明信片，頁面底下也明寫著：選倫敦、台北或達卡、仰光純粹為了示範時區，不代表也不推測她人在哪裡。
2. **每頁講清楚「非官方粉絲站」，不替她代言。** 站上也放了公開更正範本，寫錯就改，改完留下來源。
3. **把流量導回原創者，而不是把她包起來變自己的內容。** 每一則卡片跟條目都附原始連結，讓第一次認識她的人，看完之後知道去哪裡追蹤她本人、讀她的第一手文章。

把這三條紅線釘牢，粉絲站就不會變成令人不舒服的窺探，而是回到它最單純的樣子：一張寫給好作品的長書籤。

## 如果你也想用 GPT Sites 蓋一座自己的站 {#your-own-site}

看完這座站的長處與破綻，如果你心裡也浮現一個想整理的主題——不管是某位啟發你的作者、一個開源社群的演進史，還是你團隊裡總是被問十遍的技術脈絡——動手打開 GPT Sites 之前，我建議先問自己四個小問題：

1. **這座站打算贏過社群媒體哪一件事？** 別拿靜態站跟 X 或 Threads 拚「快」，你一定會輸。去拚社群媒體最弱的地方：跨年連結、可互動體驗、或者能一鍵帶走的資料清單。
2. **如果這座站明天得搬家，你有哪幾份檔一定要原樣帶走？** 在對話裡請 AI 寫頁面時，直接把「純靜態 HTML／CSS／原生 JS、開放格式資料檔放一起、平台專屬功能設成斷線可退回」當成開工條件，比事後重構省十倍力氣。
3. **你敢不敢替自己寫至少三條會擋下自己的檢查規則？** 不必複雜，哪怕只是「每筆條目都要有原文連結」「查核日期跟事件日期分開寫」「引用別人的數字不標成自己測的」，你的站就會立刻跟滿街的 AI 摘要站拉開距離。
4. **如果明天只准留下最像「你」的一個小角落，那是哪一頁？** 對 POTETO CLUB 來說，不是 576 頁這個數字，而是那張可以切去仰光的白心明信片，跟那條跨過十二年的狗狗線索。

## 在演算法把昨天沖走之前，幫喜歡的東西留一張椅子 {#closing}

這陣子大家常在討論，AI 把寫程式的門檻壓得這麼低之後，網路會不會只剩下更多更快、看過就忘的內容。

蓋完 POTETO CLUB，我對這件事反而多了一點樂觀。門檻變低之後，真正變便宜的不是敷衍，而是以前因為「太小、太偏、太花時間，不值得開一個專案」而永遠沒人做的那些事——替一句三個字的聖誕祝福畫一張時區明信片、替四句同事鬥嘴做三顆會變字的鍵帽、把 2026 年直播裡一秒的小狗連回 2014 年的舊教學，然後寫一支 126 行的小程式盯著自己不要吹牛。

如果有一天，有人點開 POTETO CLUB，只是為了找那一秒窩在腿上的小狗，順手點進 2014 年的 `dog-card`，接著去追蹤了 `@poteto` 本人——那這 576 頁零框架的網頁，就算沒白寫了。

---

## 參考資料 {#references}

- **[1]** [POTETO CLUB：首頁（V3 手帳版與 55 則內嵌動態快照，2027-01-01 查核）]({{ poteto_home }})
- **[2]** [OpenAI Help Center：Creating and using ChatGPT Sites（2027-01-01 查核）](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)
- **[3]** [POTETO CLUB：全站目錄與中英雙語入口（sitemap 實測 576 頁）]({{ poteto_home }}explore/)
- **[4]** [POTETO CLUB：一顆白心，兩個日期（互動航空明信片與時區練習）]({{ poteto_home }}columns/white-heart/)
- **[5]** [POTETO CLUB：他只改了兩個字母，就想把工作交給 AI]({{ poteto_home }}columns/two-letters/)
- **[6]** [POTETO CLUB：狗狗在哪裡？同一個需求，五種做法]({{ poteto_home }}columns/find-the-dog/)
- **[7]** [POTETO CLUB：找狗狗，找到 2014 年]({{ poteto_home }}columns/dog-card/)
- **[8]** [Lauren Tan（no.lol）：Ember.js — Detecting if a DOM Element is in the Viewport（2014-11-21，含 dog-card 範例）](https://www.no.lol/2014-11-21-ember-js-detecting-if-a-dom-element-is-in-the-viewport/)
- **[9]** [Lauren Tan（no.lol）：Skeleton Screen Loading in Ember.js（2017-10-11，含 puppy 搜尋範例）](https://www.no.lol/2017-10-11-skeleton-screen-loading-in-ember-js/)
- **[10]** [POTETO CLUB：第一代首頁（V1 暗黑版與馬鈴薯吉祥物）]({{ poteto_home }}v1/)
- **[11]** [POTETO CLUB：第二代動態誌（V2 暗黑單頁動態牆）]({{ poteto_home }}v2/)
- **[12]** [POTETO CLUB：TECH IDOL CLUB（五位技術創作者與三期雙人特輯）]({{ poteto_home }}tech-idol-club/)
- **[13]** [POTETO CLUB：原片放映室（98 支影片、12 秒看門狗與字幕同步）]({{ poteto_home }}videos/)
- **[14]** [POTETO CLUB：POTETO 實驗室（6 條規則、12 組範例與 lab-engine.js）]({{ poteto_home }}labs/)
- **[15]** [POTETO CLUB：新來的工程經理，能直接改 main 嗎？（雙日提交差額拆帳）]({{ poteto_home }}columns/grok-manager/)
- **[16]** [POTETO CLUB：Grok 5 怎麼做出這片海？（6,744 格拆鏡與 WebGPU 限制聲明）]({{ poteto_home }}columns/potetolang/)
- **[17]** [POTETO CLUB：來源與方法（141 筆公開索引、27 個 fork 規則與開放檔案下載）]({{ poteto_home }}sources/)
- **[18]** [POTETO CLUB：早上八點，Lauren 的新貼文真的上線了嗎？]({{ poteto_home }}columns/did-it-publish/)
- **[19]** [POTETO CLUB：關掉畫面，誰還能接手這座島？]({{ poteto_home }}columns/autonomous-worlds/)
- **[20]** [AI Engineer CODE 2026：Lauren Tan — All Code Is Slop (Except Mine)](https://ai.engineer/code/2026/talks/lauren-tan)
- **[21]** [React Official Blog：React Compiler v1.0（2025-10-07，Lauren Tan 聯名）](https://react.dev/blog/2025/10/07/react-compiler-1)
- **[22]** [React Miami 2027 官方活動頁（2027-04-29 至 04-30）](https://www.reactmiami.com/)

<script src="{{ '/assets/js/poteto-club-article.js' | relative_url }}?v=20270101" defer></script>
