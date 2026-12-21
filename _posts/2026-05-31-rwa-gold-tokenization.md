---
title: "黃金代幣化：從黃金存摺到鏈上黃金，信任如何轉移？"
date: 2026-05-31 00:04:00 +0800
last_modified_at: 2026-12-19
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-gold-tokenization.svg
og_image: /assets/img/rwa/rwa-gold-tokenization-og.jpg
hero_image: true
seo_title: 黃金代幣化怎麼運作？從台灣黃金存摺到鏈上黃金 RWA 完整解析
description: "從台灣黃金存摺、PAXG 與 XAUT 看黃金代幣如何對應實物，以及保管、兌付與信任的關係。"
keywords: 黃金代幣化,黃金存摺,RWA,代幣化黃金,PAXG,XAUT,鏈上黃金,資產代幣化,區塊鏈,黃金投資,史旺基,Swanky Studio
cover_alt: "黑底封面寫著「黃金代幣化」，右側以金條輪廓連向黃金代幣。"
cta_context: technical
tags: ["黃金代幣化", "黃金存摺"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
---

在現實世界資產（Real World Assets，RWA）的代幣化應用裡，黃金大概最容易理解。黃金就是黃金，一塊金屬。但要把它搬上鏈，第一個問題就來了。**那塊金屬，到底放在哪裡？**

我還想追問一句。你在甲銀行買了黃金，現在走進乙銀行想把金條領走，櫃檯憑什麼交貨？交出去之後，甲銀行又怎麼知道你已經領過了？

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>台銀新臺幣黃金存摺按公克掛牌。換金條時，就算重量剛好，還得看要補多少價差。</li>
<li>能查到對應的金條，還要看誰有權領、一次得領多少、去哪裡領。</li>
<li>央行規劃 2027 年先試辦銀行間交易。民眾仍用原銀行的服務，銀行在背後交換代幣。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">你買到什麼</span>
      <ol class="article-toc-items">
        <li><a href="#gold-rights">金價漲了，和能不能領到金條是兩回事</a></li>
        <li><a href="#gold-products">同樣買黃金，拿到的東西差很大</a></li>
        <li><a href="#passbook">翻開台銀的黃金存摺，看哪三個數字？</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">銀行如何交貨</span>
      <ol class="article-toc-items">
        <li><a href="#gold-twin">金條在金庫，鏈上發行的是什麼？</a></li>
        <li><a href="#gold-custody">誰能查到哪一根金條？</a></li>
        <li><a href="#gold-taiwan">在甲銀行買，到台銀領，還差哪些步驟？</a></li>
        <li><a href="#gold-check">我會拿一張用過的憑證再試一次</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 一、金價漲了，和能不能領到金條是兩回事 {#gold-rights}

黃金有個有趣的雙重身分。買進時，你可能看中它儲存價值的用途，盯的是每公克的價格。哪天想把黃金打成一對結婚戒指，問題就變成重量、成色和交貨日期。

所以我會先問，**你手上的東西，能讓你向誰要求什麼？** 這個問題，從金條、黃金存摺一路問到鏈上黃金都管用。

## 二、同樣買黃金，拿到的東西差很大 {#gold-products}

| 買進的商品 | 到手的是什麼 | 想拿實物，先查什麼 |
|---|---|---|
| 已交貨的金條 | 金條本身 | 重量、成色、保管地點 |
| 黃金存摺 | 銀行記在帳上的黃金數量 | 可換哪些金品，要補多少錢 |
| 黃金指數股票型基金（ETF） | 基金單位 | 誰能申請實物贖回 |
| 黃金期貨 | 契約上的權利義務 | 到期如何交割、能否申請轉現貨 |

舉兩個例子。[SPDR 黃金信託的產品頁](https://www.ssga.com/us/en/individual/etfs/spdr-gold-shares-gld)附有常見問題（GLD FAQ）。依 2026 年 1 月版第 4 頁的說明，受託人透過指定參與機構辦理申購與贖回。個人投資人想換實物，得先找自己的券商洽談。再看[臺灣期貨交易所的臺幣黃金期貨](https://www.taifex.com.tw/cht/2/tGF)，採現金交割，另可依規定申請用櫃買中心的黃金現貨交收未了結的部位。

## 三、翻開台銀的黃金存摺，看哪三個數字？ {#passbook}

先看**掛牌單位**。以[台銀黃金存摺的三種幣別牌價](https://event.bot.com.tw/digital-deposit/gold)為例，新臺幣和人民幣計價的黃金存摺，每公克報一個價。美元計價的每英兩報一個價，台銀按 31.1 公克折算。銀樓常聽到的「一台錢多少」，不能拿來直接讀這張牌價表。

再看**金品規格**。帳上有幾公克是一件事，要換哪種金條、重量和成色如何，要看你選的商品。光看「黃金存摺」四個字，推不出每家銀行、每種金品都有同樣的純度。

第三個數字最容易漏掉，叫**應補繳款**。假設同一時間銀行的新臺幣黃金存摺賣出價每公克 4,000 元，100 公克金條賣出價 406,000 元。帳上正好有 100 公克，換這根金條還要補多少錢？

**406,000 − 4,000 × 100 ＝ 6,000 元。** 這是假設價格。自己試算時，從台銀「新臺幣黃金牌價」選同一時間的兩個「本行賣出」價格，再和表內列出的「黃金存摺轉換金品應補繳款」比一比。台銀的黃金存摺約定事項第 9 點還要求先跟原開戶行約好規格、數量和提貨日期。

順帶一提，台銀這本存摺不計息，也不在存款保險的保障範圍內。金價跌了，仍可能賠錢。

## 四、金條在金庫，鏈上發行的是什麼？ {#gold-twin}

央行在[簡報檔第 6 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}區分兩種做法。債券可以從發行那天起就在鏈上記錄權利，叫「數位原生」。金庫裡的實體黃金，則可以在鏈上有個對應的「數位孿生」。代幣能轉手，金條可以留在原地。

**鑄造**是新發代幣，**銷毀**是讓已發行的代幣退出流通。至於哪個時點要把黃金留給誰、誰能指示金庫交貨，得看每一套制度。

以[台銀的跨行實證](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)為例，開出提領憑證時，系統同步圈存等值黃金，也就是先把這份黃金保留起來。開了憑證，客戶還沒領走金條。這段時間要是又能把同一份黃金賣掉，帳就出問題了。

## 五、誰能查到哪一根金條？ {#gold-custody}

國際上有兩種黃金代幣，發行人都提供了查核線索。

- [PAX Gold（PAXG）](https://docs.paxos.com/guides/stablecoin/paxg)每枚對應倫敦金庫中符合交割規格的金條所含的一金衡盎司純金。按 [Paxos 的查詢說明](https://support.paxos.com/articles/5590384005-pax-gold-paxg)，自行在以太坊上持有的人可以用地址查對應金條。
- [Tether Gold（XAUT）](https://gold.tether.to/faq)同樣以一金衡盎司純金為單位，可以查地址對應的金條序號、重量和成色。要向發行人贖回實物，卻得湊足整根金條，實體交貨地點也限於瑞士境內。

**能查到金條編號，跟能把金條領回家，差了一整套兌付條件。** 發行人的對照表、保管人的庫存、第三方查驗涵蓋的日期和範圍，都要分開看。鏈上的轉帳紀錄本身，無法替金庫盤點。

換到台銀的實證，參與銀行共同維護帳本，只有核可的機構能加入。這裡談的「可查」，還得加上主詞。客戶、往來銀行和保管機構，各能看到哪一段？

## 六、在甲銀行買，到台銀領，還差哪些步驟？ {#gold-taiwan}

[台銀的實證紀錄](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)顯示，2025 年 12 月 30 日，九家金融機構完成第一階段期末驗證。查核時，台銀列出十二家金融機構和財金公司，進度仍標示「驗證中」。

再看[央行 2026 年 12 月 10 日的演講詞第 8 至 9 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}。金融聯盟鏈規劃 2027 年先試辦銀行間的黃金存摺交易。開頭那位客戶，照樣用往來銀行的網銀。銀行之間才會發生下面這些事。

1. **買進時**，銷售銀行把跨行結算代幣付給保管黃金的台銀，同時取得台銀發行的等值黃金代幣。
2. **申請提領時**，銷售銀行把相應的黃金代幣轉回台銀，台銀開出提領憑證，經銷售銀行交給客戶。
3. **到指定台銀分行領取時**，依規劃，系統銷毀原黃金代幣和提領憑證，再交付實體黃金。

央行預估等待時間可從約兩週縮短到三天。實際能省幾天，要等試辦數據。想知道第一步的跨行結算代幣從哪裡來，可以接著看[台灣的代幣化清算案例]({{ '/technical/rwa/taiwan-settlement/' | relative_url }})。

另外，[集保結算所排定 2026 年 12 月 15 至 21 日的擬真測試](https://web.tdcc.com.tw/boWeb/99/1150031027.pdf#page=1)，標的是配合櫃買中心定期定額業務的黃金現貨。這份測試通知不能當成銀行已開放跨行領金的公告。

## 我會拿一張用過的憑證再試一次 {#gold-check}

如果由我驗收這套系統，我會請兩個櫃檯在測試環境拿同一張憑證請領。哪一邊能交貨？另一邊何時知道這張憑證已經用過？要是銷毀成功，櫃檯卻因故沒交出金條，又該憑哪筆紀錄補辦？

想比較有現金流的資產，可以讀[〈債券代幣化〉]({{ '/technical/rwa-bond-tokenization/' | relative_url }})，或接著看[〈標準演進史〉]({{ '/technical/rwa-standards-evolution/' | relative_url }})與[〈RWA 是什麼〉]({{ '/technical/rwa-tokenization-overview/' | relative_url }})。

**2026 年 12 月 19 日查核。** 對照台銀《開戶總約定書》裡的〈黃金存摺約定事項〉第 1、3、9 點（2026 年 11 月版）、[實證進度](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)和[央行演講及簡報](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}。跨行提領正式開放日期、適用分行、費用和實際等候時間仍待確認。

> 想為你的團隊建立 Web3 與 RWA 的完整知識基礎？歡迎了解我的 [Web3 企業內訓課程]({{ '/education/crypto/' | relative_url }}) 與 [技術顧問服務]({{ '/technical/' | relative_url }})。
