---
title: "債券代幣化：為什麼債券是 RWA 的主戰場？談 DvP 與台灣市場機會"
date: 2026-05-31 00:03:00 +0800
last_modified_at: 2026-12-19
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-bond-tokenization.svg
og_image: /assets/img/rwa/rwa-bond-tokenization-og.jpg
hero_image: true
seo_title: 債券代幣化怎麼交割？DvP、台灣公債與存款代幣試驗
description: "從一張百萬元債券的利息算起，看懂券款對付、當日交割與原生發行的差別，再看台灣怎麼試驗存款代幣與債券代幣交割。"
keywords: 債券代幣化,RWA,DvP,券款對付,公債,台灣債券市場,櫃買中心,集保,代幣化債券,T+0,區塊鏈,史旺基,Swanky Studio
cover_alt: "黑底封面寫著「債券代幣化」，以雙向箭頭連接債券代幣與存款代幣，說明交券與付款互為條件。"
cta_context: technical
tags: ["債券代幣化", "RWA"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
---

買一張債券，銀行早上九點把錢匯出，下午三點才收到券。兩筆都在今天入帳，算不算「一手交錢，一手交券」？

做現實世界資產（Real World Assets，RWA）代幣化，我會把債券列為主戰場。光是這六個小時，就能看出一套系統有沒有保護買方。等到付息日，還有第二個問題。這一筆利息，該付給誰？

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>固定利率債券的付息規則可以寫成程式。發行人要備足款項，系統也得認得付息對象。</li>
<li>成交當天完成交割叫 T+0。券款對付（DvP）更要看交券與付款是否互為條件。</li>
<li>台灣在 2025 年試驗用存款代幣和債券代幣交割，銀行間的清算由央行準備金代幣支援。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">從借據到鏈上債券</span>
      <ol class="article-toc-items">
        <li><a href="#一債券就是一張借據">一百萬元每年領多少利息</a></li>
        <li><a href="#二台灣債券市場長什麼樣">台灣的債券交易與交割</a></li>
        <li><a href="#三債券可以原生這是它和黃金的根本差異">孿生與原生的差別</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">買賣雙方怎麼交割</span>
      <ol class="article-toc-items">
        <li><a href="#四dvp整件事的關鍵字">把 DvP、T+0 和原子交割分開看</a></li>
        <li><a href="#五為什麼債券是台灣-rwa-的好起點">台灣的跨機構試驗</a></li>
        <li><a href="#結語">一筆差一元的驗收題</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 一、債券就是一張「借據」 {#一債券就是一張借據}

借錢的人叫發行人，出錢的人叫投資人。以固定利率、定期付息、到期一次還本的債券為例，先看這五個欄位。

| 欄位 | 在這筆假設交易裡怎麼讀 |
|---|---|
| 面額（Par Value） | 新臺幣 100 萬元，到期按面額還本。買進時成交價可能高於或低於面額 |
| 票面利率（Coupon Rate） | 年利率 1.625%，用面額算利息 |
| 付息頻率 | 每年一次，約定每年 5 月 15 日付息 |
| 計息起日 | 第一年從 5 月 15 日開始計息 |
| 到期日（Maturity） | 十年後的 5 月 15 日還本並付最後一期利息 |

假設每期剛好一年，先不計稅費。每年利息是 1,000,000 × 1.625% ＝ 16,250 元。改成半年付一次、每期恰好半年，每次就是 8,125 元。**少看一個付息頻率，程式就可能多付一倍。**

如果債券在兩次付息之間轉手呢？我會先翻發行條件，找出認定誰有權領息的時間，再檢查那一刻的持有人紀錄。只拿今天的餘額來發錢，可能把利息付給後來才買進的人。

## 二、台灣債券市場長什麼樣？ {#二台灣債券市場長什麼樣}

先把「在哪裡成交」和「在哪裡把錢和券交清」分開。

[櫃買中心的債券制度簡介](https://www.tpex.org.tw/zh-tw/bond/service/introduction/tpex-bond.html)列了幾種交易方式。原則上，買賣雙方可以在證券商營業處所議價。中央政府登錄公債、公司債和金融債券等，也可以透過債券等殖成交系統交易。

再看中央政府登錄公債。依[央行的中央登錄債券清算交割系統簡介](https://www.cbc.gov.tw/tw/cp-2145-101147-c3b39-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}，買賣雙方分屬不同清算銀行時，從 **2008 年 4 月 14 日**起，交易轉帳就採跨行款券同步交割。清算銀行替客戶辦理轉帳，系統把券的移轉和款項的移轉連在一起。

所以，今天有人跟我說「把債券搬上鏈，就能一手交錢、一手交券」，我會請他多說一步。現有系統已經有這項保障，新系統究竟能替哪一方省掉哪一道手續？

## 三、債券可以「原生」，這是它和黃金的根本差異 {#三債券可以原生這是它和黃金的根本差異}

[黃金篇]({{ '/technical/rwa-gold-tokenization/' | relative_url }})談到一個保管問題。金條留在庫房，代幣如何對應到提領黃金的權利？債券則有兩種做法。央行在[演講詞第 2 頁註 4](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}把兩者叫作「孿生」與「原生」。

- **孿生債券**已有一檔傳統債券。要確認誰保管原券、多少原券對應多少枚代幣，兌回時兩邊怎麼銷帳。
- **原生債券**直接在鏈上發行，代幣本身表彰權利，省掉另一份對應的傳統債券。持有人紀錄、付息與收款結果仍要核對。

[瑞銀（UBS）在 2022 年 11 月公布的數位債券](https://www.ubs.com/jp/ja/about/newsdisplay-ndp/en-20221103-digital-bond.html)，發行規模 3.75 億瑞士法郎，期限三年。它只以數位形式在 SIX Digital Exchange 發行，卻能在這個數位交易所和傳統的瑞士證券交易所兩地掛牌交易。**在哪裡發行，跟投資人從哪裡買進，是兩個問題。**

## 四、DvP：整件事的關鍵字 {#四dvp整件事的關鍵字}

回到早上九點匯款、下午三點交券的例子。假設早上九點那筆錢已經付清，就算下午賣方交不出券，付款也照樣生效。這筆交易即使在成交當天完成，買方還是冒了拿不到券、整筆本金都可能損失的風險。

[國際清算銀行支付暨市場基礎設施委員會的定義](https://www.bis.org/committees/cpmi/glossary?selection=26)給了一個簡單的判準。**券款對付（Delivery versus Payment，DvP）**要把兩筆移轉連起來，交券和付款互為條件。少一邊，另一邊也不能單獨完成。

| 名詞 | 要檢查什麼 |
|---|---|
| T+0 | 成交日當天是否完成交割？ |
| DvP | 一方能不能拿走錢，卻沒有交出券？ |
| 原子交割 | 約定一起完成的步驟，能否保證全部成功，否則整筆不成立？ |
| [無款交券（Free of Payment，FoP）](https://www.bis.org/committees/cpmi/glossary?selection=128) | 這筆證券移轉本身，是否沒有對應的資金移轉？ |

把款、券兩筆移轉寫進同一筆原子交易，可以實作 DvP。也能用不同系統連動，前面台灣的跨行公債交割就是例子。選哪一種清算資產，得另外看交易雙方用什麼錢、在哪裡付清。

還有一筆容易漏算的成本。假如今天沒交割成，明天同一張債券漲了兩萬元，買方另找賣家就得多花兩萬元。DvP 防的是付了整筆錢卻沒拿到券，無法替買方保證明天的價格。

## 五、為什麼債券是台灣 RWA 的好起點？ {#五為什麼債券是台灣-rwa-的好起點}

央行的[簡報檔第 15 頁（圖上頁碼 14）](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}把兩次試驗畫在一起。先跟著錢走一遍。

1. **2024 年先試銀行之間怎麼轉錢。** 央行、財金公司和少數銀行建置代幣化金流試驗平台，用央行準備金代幣支援不同銀行的存款代幣互轉。準備金是銀行存放在央行的錢。
2. **2025 年再接上債券。** 財金公司與集保結算所合作，試驗存款代幣與債券代幣的交割。圖右在集保公司下方列出甲、乙兩家公司的債券代幣。左邊是各銀行的存款代幣，銀行之間由央行準備金代幣支援清算。

我在初稿把新台幣穩定幣當成補齊付款端的必要條件。這兩次試驗提供了另一條路。**看見一枚存款代幣，還要再往下問，不同銀行彼此拿什麼把帳結清？**

到了 2026 年，央行同意試辦，把跨行結算擔保專戶的一部分餘額分流，轉成「跨行結算代幣」，供金融聯盟鏈上的金融機構清算。依 12 月 10 日公布的規劃，2027 年先試銀行間的黃金存摺業務。讀[台灣的金流與黃金交割案例]({{ '/technical/rwa/taiwan-settlement/' | relative_url }})時，可以對照申購和提領兩個階段，看看錢、黃金代幣和提領憑證各到誰手裡。

## 結語 {#結語}

如果讓我驗收債券代幣化系統，我會先安排一筆**買方差一元**的交易。先確認沒有其他授信或墊款，再看賣方的券會不會被交出去。接著把那一元補足，重新交易，查買方拿到的券、賣方收到的款和兩家銀行的紀錄能不能對上。

兩筆都過關，再讓系統跑到下一個付息日。這時候，第一節那 16,250 元要付給誰，才有辦法從頭查到尾。

延伸閱讀本系列：[〈RWA 是什麼〉]({{ '/technical/rwa-tokenization-overview/' | relative_url }})（總論）、[〈黃金代幣化〉]({{ '/technical/rwa-gold-tokenization/' | relative_url }})、[〈標準演進史〉]({{ '/technical/rwa-standards-evolution/' | relative_url }})。

> 你的團隊正在評估債券或其他資產的代幣化嗎？歡迎了解我的 [技術顧問服務]({{ '/technical/' | relative_url }})，或為組織安排一場 [Web3 企業內訓]({{ '/education/crypto/' | relative_url }})。

> **2026 年 12 月 19 日核對。** 依國際清算銀行的 [DvP](https://www.bis.org/committees/cpmi/glossary?selection=26)、[FoP](https://www.bis.org/committees/cpmi/glossary?selection=128) 定義及台灣央行[清算交割說明](https://www.cbc.gov.tw/tw/cp-2145-101147-c3b39-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}修正付款條件。台灣試驗與規劃見央行[12 月 10 日演講詞第 4、7 至 11 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}與[簡報檔第 15 至 20 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}。試驗資料未確認代幣化債券正式開辦日，文中利息與驗收情境均為假設。
