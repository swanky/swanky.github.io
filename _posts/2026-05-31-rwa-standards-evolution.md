---
title: "RWA 代幣化標準演進史：從 Colored Coins 到 ERC-3643 的十二年"
date: 2026-05-31 00:02:00 +0800
last_modified_at: 2026-12-19
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-standards-evolution.svg
og_image: /assets/img/rwa/rwa-standards-evolution-og.jpg
hero_image: true
seo_title: RWA 代幣化標準演進史｜ERC-1400・ERC-3643・CMTAT 全解
description: "從 Colored Coins 到 ERC-3643，回顧現實世界資產代幣標準的演變，以及 CMTAT 的設計取捨。"
keywords: RWA,代幣化,ERC-3643,CMTAT,ERC-1400,ERC-1404,證券代幣,STO,T-REX,區塊鏈,史旺基,Swanky Studio
cover_alt: "黑底封面寫著「標準演進史」，右側時間軸從 2014 年的地址格式提案延伸到 2026 年 DTC 推出代幣化服務。"
cta_context: technical
tags: ["RWA", "代幣化"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
---

你有 100 枚債券代幣，準備轉 50 枚給我。餘額夠，手續費也夠，錢包卻說「交易失敗」。是我沒通過身分查核？你的帳戶被凍結？還是這一檔債券限制每個人能持有的數量？

我整理現實世界資產（Real World Assets，RWA）代幣標準的演變，最在意這一刻。錢包能不能在你送出之前，就說清楚哪個條件沒過？等到可以交券了，銀行又靠什麼確認款項也付清？

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>ERC-20 規定怎麼查餘額、怎麼轉帳。誰能持有、誰能凍結，還要看代幣另外採用哪些規則。</li>
<li>ERC-1404 提供限制代碼，ERC-3643 規定如何驗證投資人資格。採用 CMTAT 的團隊還要核對版本與部署選項。</li>
<li>台灣的債券代幣試驗把交券和銀行清算接在一起。能轉帳，只回答了交割的一半。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">從錢包往下查</span>
      <ol class="article-toc-items">
        <li><a href="#erc-20-的四個缺口">ERC-20 留下的四個問題</a></li>
        <li><a href="#史前時代20142016想法有了土壤還沒到">2014 年錢包認不出資產怎麼辦</a></li>
        <li><a href="#寒武紀大爆發20172018三條路線同時啟動">兩份 2018 年提案與後來的身分驗證</a></li>
        <li><a href="#分層共識的形成">把同一筆交易分成三層看</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">走進金融市場</span>
      <ol class="article-toc-items">
        <li><a href="#瑞士先行20202022法律框架才是充分條件">瑞士數位債券怎麼掛牌</a></li>
        <li><a href="#機構入場20232024大象開始跳舞">2024 年的基金與債券試驗</a></li>
        <li><a href="#美國覺醒20252026一年走完別人三年的路">美國 DTC 怎麼記帳</a></li>
        <li><a href="#台灣的位置務實的後發先至">台灣怎麼把交券接上金流</a></li>
        <li><a href="#標準成熟度總評">規格狀態和程式版本</a></li>
        <li><a href="#結語站在十二年的肩膀上">一筆轉帳怎麼驗收</a></li>
      </ol>
    </li>
  </ol>
</nav>

## ERC-20 的四個缺口 {#erc-20-的四個缺口}

[ERC-20](https://eips.ethereum.org/EIPS/eip-20) 是以太坊的代幣介面標準。錢包照著同一套規格，就能對不同代幣查餘額（`balanceOf`）、送出轉帳（`transfer`），也能查別人獲准代你動用的額度（`allowance`）。

回到那 50 枚債券代幣。只看這份規格，答不出下面四個問題。

- **誰能持有？** 如果發行條件限定投資人資格，收款的錢包地址怎麼連到查核結果？
- **能不能凍結？** 100 枚裡有 60 枚暫時不能動，使用者怎麼知道能轉出的只剩 40 枚？
- **能不能強制移轉？** 若有合法的執行依據，誰有權代為移轉？如何留下紀錄？
- **利息怎麼算？** 如果按上週五收盤時的持有量付息，去哪裡查當時的餘額？

開發者可以加寫這些規則，繼續提供 ERC-20 的轉帳功能。麻煩在於，每家都用自己的問法，錢包就得為每種代幣重新串接。

## 2014–2016 年，錢包得先認得資產 {#史前時代20142016想法有了土壤還沒到}

[Open Assets 協議](https://github.com/OpenAssets/open-assets-protocol/blob/master/specification.mediawiki)在比特幣交易裡標記不同資產，這類代幣叫 Colored Coins。想像有人承諾，拿特定標記的代幣來，就能向他兌回約定的東西。收款人必須認得標記，才知道手上多了什麼。

我特別喜歡讀它 [2014 年 10 月的地址格式提案](https://github.com/OpenAssets/open-assets-protocol/blob/master/address-format.mediawiki)。開頭寫到，不認得協議的錢包可能把帶有資產標記的交易輸出當成一般比特幣花掉，連帶破壞那筆資產紀錄。提案因此設計了專用地址格式，讓錢包能辨別。

2015 年 11 月提出的 ERC-20，讓以太坊上的代幣有一組共用的操作方法。接下來，錢包還需要理解「這筆不能轉」的理由。

## 2017–2018 年，轉帳限制要寫到多細？ {#寒武紀大爆發20172018三條路線同時啟動}

同樣在 2018 年 9 月公開的兩份提案，回答的範圍差很多。

1. [ERC-1400](https://github.com/ethereum/EIPs/issues/1411)從證券持有人的權利出發。它討論如何把餘額分組、怎麼讓指定角色在特定情況下移轉資產，也提供轉帳前查詢能否執行的方法。
2. [ERC-1404](https://github.com/ethereum/EIPs/issues/1404)只加了兩個查詢。先問 `detectTransferRestriction` 取得限制代碼，再用 `messageForTransferRestriction` 讀出這個代碼的意思。舉例來說，發行人可以讓錢包在送出前就告訴你「收款人不在名單上」。

第三條路線把焦點放在**誰能證明收款人合格**。2021 年 7 月建立的 [ERC-3643（T-REX）規格](https://eips.ethereum.org/EIPS/eip-3643)，讓代幣合約查詢地址對應的身分紀錄、所需資格，以及出具資格證明的機構是否受信任。

## 分成三層，才看得出差別 {#分層共識的形成}

我把開頭的 50 枚拆開來看。下表是一種檢查設計的方法，各列可以由同一份合約或不同程式負責。

| 要查的問題 | 這筆交易可能遇到的事 | 規格或實作裡的線索 |
|---|---|---|
| 餘額能用多少 | 100 枚凍結 60 枚，只剩 40 枚可用 | 總餘額和凍結數量分別查 |
| 收款人資格 | 就算改轉 30 枚，我的資格證明也可能已過期 | ERC-3643 的 `isVerified` 驗證收款人 |
| 交易條件 | 我有資格，收下後卻可能超過這一檔的持有上限 | ERC-3643 的 `canTransfer` 檢查這筆移轉是否合規 |

實際系統有時會把規則交給外部程式檢查。以瑞士資本市場與技術協會（CMTA）的代幣實作 CMTAT 為例，[v3.3.0 的文件](https://github.com/CMTA/CMTAT/blob/v3.3.0/doc/README.md)列出 ERC-3643 的支援範圍時，特別註明不含鏈上身分。若系統需要投資人資格驗證，我就會追問由誰提供、資料多久更新一次。

## 瑞士先行（2020–2022），法律與債券怎麼接上 {#瑞士先行20202022法律框架才是充分條件}

瑞士[聯邦政府的說明](https://www.admin.ch/en/nsb?id=84035)把分散式帳本技術（DLT）修法分成幾個時間點。國會在 2020 年 9 月通過修法，部分條文於 2021 年 2 月生效，8 月全面生效，包括新增 DLT 交易設施的許可制度。

2022 年 11 月，[瑞銀（UBS）公布一筆 3.75 億瑞士法郎的三年期數位債券](https://www.ubs.com/jp/ja/about/newsdisplay-ndp/en-20221103-digital-bond.html)。它只以數位形式發行，卻能在 SIX Digital Exchange 與傳統的瑞士證券交易所掛牌交易。看這個案例，我會把發行、交易和交割分開看。能在兩個地方交易，並不表示有兩份債券。

## 機構入場（2023–2024），開始問誰能用 {#機構入場20232024大象開始跳舞}

2024 年 3 月，[貝萊德和 Securitize 公布 BUIDL 基金](https://securitize.io/press/blackrock-launches-first-tokenized-fund-buidl-on-the-ethereum-network)，讓符合資格的投資人認購。基金投資現金、美國國庫券與附買回交易。投資人持有的是基金代幣，無法從錢包裡挑出一張國庫券自行處分。

同年 6 月，台灣金管會與集保結算所、金融機構組成 [RWA 代幣化小組](https://www.fsc.gov.tw/userfiles/file/115%E9%87%91%E8%9E%8D%E7%9B%A3%E7%9D%A3%E7%AE%A1%E7%90%86%E5%A7%94%E5%93%A1%E6%9C%83%E5%96%AE%E4%BD%8D%E9%A0%90%E7%AE%97%E6%A1%88.pdf#page=24)，分國內債券、外國債券、基金三組進行概念驗證。拿基金和債券分開測，就能一次問清楚，持有人領的是基金分配，還是某一檔債券的利息？

歐盟的[加密資產市場規則（MiCA）](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09)也在 2024 年分階段適用。第 2 條第 4 項排除已屬金融工具的加密資產。看到代幣名稱裡有「基金」兩字，還得回頭看它表彰什麼權利，才能判斷適用規則。

## 美國（2025–2026），哪一本帳才算數？ {#美國覺醒20252026一年走完別人三年的路}

2025 年 12 月，美國證券交易委員會（SEC）工作人員對證券集中保管機構 DTC 提出的初期方案發出[不採取執法行動函（CCH 影本第 3 頁）](https://business.cch.com/srd/20251212-dtcnal121125.pdf#page=3)。我會先翻第 3 頁。DTC 用 LedgerScan 追蹤參加者持有與移轉的代幣權益，作為正式帳冊紀錄。原證券還是登記在 DTC 的名義持有人名下。這套方案也沒有指定單一區塊鏈或代幣協議。

同一封信的第 6、7 頁限定了答覆的事實基礎、涉及的規定和期間。把它讀成所有代幣化證券都得到監理許可，範圍就放大了。

到了 2026 年，兩個日期又各自回答不同問題。[3 月 18 日，SEC 核准 Nasdaq 的交易規則變更](https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05563.htm)，涉及以代幣形式交易證券。[10 月 28 日，DTCC 宣布 DTC 推出代幣化服務](https://www.dtcc.com/press-releases/2026/dtcc-tokenization-service-goes-live)，讓符合資格的使用者在傳統與代幣形式間轉換 DTC 保管的證券。前者談交易所的規則，後者談保管機構提供的服務。

## 台灣的位置，從一筆交割看兩套系統 {#台灣的位置務實的後發先至}

假設上面的 50 枚已經通過資格、餘額和交易限制檢查。接著才是銀行最在意的問題。買方付不出錢，賣方的券會不會照樣轉走？

[券款對付（DvP）](https://www.bis.org/committees/cpmi/glossary?selection=26)把交券與付款連在一起，兩邊互為條件。央行 2026 年 12 月 10 日公布的[簡報檔第 15 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}很好讀。左邊畫了幾家銀行的存款代幣，上方是銀行間清算用的央行準備金代幣。右邊在集保公司下方列出甲、乙兩家公司的債券代幣。中間一條雙向箭頭，把兩套系統連起來。

這張圖彙整兩次試驗。2024 年先測不同銀行間的存款代幣互轉，2025 年再由財金公司與集保結算所合作試驗存款代幣與債券代幣的交割。**交券時需要有付款安排，這個安排可以用銀行存款與央行準備金來做。** 初稿把穩定幣列為台灣實現鏈上 DvP 的必要條件，這裡更正。

到了 2026 年，央行同意試辦把跨行結算擔保專戶部分餘額轉成跨行結算代幣，支援金融聯盟鏈。2027 年規劃先試銀行間的黃金存摺業務。要看這套設計如何運作，可以跟著[台灣黃金申購與提領案例]({{ '/technical/rwa/taiwan-settlement/' | relative_url }})追一筆錢，再回頭查哪一方持有代幣。

## 標準成熟度總評 {#標準成熟度總評}

技術團隊挑標準時，我會把規格的定稿狀態和程式支援的版本分成兩欄。以 2026 年 12 月 19 日查到的資料來看，光看標準編號很容易漏掉一個改動。

| 規格或實作 | 讀哪份文件 | 可以核對的細節 |
|---|---|---|
| ERC-1400、ERC-1404 | [1400 提案](https://github.com/ethereum/EIPs/issues/1411)、[1404 提案](https://github.com/ethereum/EIPs/issues/1404) | 對照控制權、轉帳檢查與拒絕代碼 |
| ERC-3643 | [正式規格（Final）](https://eips.ethereum.org/EIPS/eip-3643) | 身分驗證和整筆轉帳的限制分開檢查 |
| ERC-7943（uRWA） | [正式規格（Final）](https://eips.ethereum.org/EIPS/eip-7943) | 分別查能否轉出、能否收款與能否執行特定交易 |
| CMTAT | [v3.3.0 變更紀錄](https://github.com/CMTA/CMTAT/blob/v3.3.0/CHANGELOG.md#330---2026-11-04) | 舊版的 `canTransact` 拆成 `canSend` 和 `canReceive` |

想像一個只准收款、暫停轉出的帳戶。新版錢包可以分開顯示兩個答案。舊錢包若只會呼叫已移除的查詢，畫面上那句「交易失敗」，可能是錢包問錯了問題。

## 結語：站在十二年的肩膀上 {#結語站在十二年的肩膀上}

2014 年的錢包要認得手裡是哪一種資產。十二年後，還得弄清楚誰能收、能收多少、券和款怎麼一起交清。

回到開頭。假設帳上能動用 40 枚，我會先試著轉 50 枚，再改成 30 枚，看系統會不會擋下第一筆、放行第二筆。接著只把收款人換成資格過期的人。最後換回合格的收款人，讓買方少付一元，查交割系統會不會放走賣方的券。**每次只改一個條件，才看得出哪一道檢查真的有用。**

延伸閱讀[合規型代幣標準的設計取捨]({{ '/technical/rwa-compliant-token-standards/' | relative_url }})與[債券代幣化和券款對付]({{ '/technical/rwa-bond-tokenization/' | relative_url }})。

> 想更系統地理解 RWA 與 Web3 在金融場景的應用？歡迎參考我的 [Web3 企業內訓課程]({{ '/education/crypto/' | relative_url }})，或閱讀本系列其他文章。

> **2026 年 12 月 19 日核對。** 台灣試驗、試辦與治理規劃見[央行演講詞第 7 至 11 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}及[簡報檔第 15 至 23 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}。規格與版本分別查閱以太坊標準頁及 CMTA 發布紀錄。兩份央行資料沒有指定金融聯盟鏈採用哪一套代幣介面，本文的轉帳測試是設計範例，未在該平台實測。
