---
layout: wiki-entry
wiki: web3
wiki_id: why-on-chain
title: 預測市場放上區塊鏈，換到什麼、付出什麼？
summary: 公開記帳方便跨地收付款，也讓人事後查錢去了哪裡。但十個收款地址背後可能只有一個人，誰贏仍要帳本以外的人認定，各地法規也照樣適用。
description: 比較持牌交易所自己結算，以及買賣在鏈下配對、成交後在鏈上結算的兩種做法。用一個事後被追出十個位址的案例，看清公開帳本查得到哪些事、查不到哪些事，以及為什麼連得上不等於合法。
aliases: [鏈上結算, 鏈下撮合, Onchain Settlement, Kalshi, Polymarket]
plain_title: 大家都能查帳，就能知道背後是哪個人嗎？
needs: 先知道區塊鏈是大家能核對的帳本
prereq: [blockchain]
takeaways:
  - 網站可以自己記帳，也能公開部分紀錄
  - 一個人可能用好幾個地址
  - 誰贏了，仍要另外查
category: prediction
order: 6
verified: 2026-12-10
permalink: /education/crypto/wiki/why-on-chain/
nav_active: education
related: [prediction-market, yes-no-shares, price-and-volume, ledger-guarantees, uma-optimistic-oracle, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#chain
    note: 專欄逐項列出成交、持有份額、當時的掛單與結案答案各能去哪裡查。
figure:
  src: /assets/img/diagrams/web3-wiki/why-on-chain.svg
  width: 928
  height: 454
  src_m: /assets/img/diagrams/web3-wiki/why-on-chain-m.svg
  width_m: 400
  height_m: 770
  alt: 預測市場的取捨：把交易放上區塊鏈，換到三個好處，也付出三個代價。好處一是跨地收付款，用穩定幣收付，省去逐國找銀行合作。好處二是照規則兌回，結案後人人都能核對兌回紀錄。好處三是事後能追查，交易記在公開帳本，足跡查得到。代價一是身分難確認，同一個人可以開多個帳號。代價二是結果要人判定，誰贏要由鏈外的人依規則認定。代價三是受各地監管，平台能跨國使用，各地法規仍適用。
  caption: 上鏈換到的是收付與查帳，誰能參與、答案誰說了算，仍要靠鏈外的人和法規。
sources:
  - name: Polymarket 官方文件〈Order Lifecycle〉（網頁存檔 2026-11-28）
    url: https://web.archive.org/web/20261128000551/https://docs.polymarket.com/concepts/order-lifecycle
    note: 依 2026-11 的存檔內容，核對買賣單在鏈下建立、由營運者配對、成交後在鏈上結算
  - name: Polymarket 官方文件〈Positions & Tokens〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens
    note: 依 2026-11 的存檔內容，核對兩種份額以 ERC-1155 餘額記帳與結算金額
  - name: Polymarket 官方文件〈Resolution〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution
    note: 依 2026-11 的存檔內容，核對結案答案經提案、異議與投票的程序認定
  - name: Kalshi 官方說明〈Market Outcomes〉（2026-03-17 更新）
    url: https://help.kalshi.com/en/articles/13823826-market-outcomes
    note: 2026-12-10 讀取，核對合約到期後由 Kalshi 依規則與指定來源判定結果
  - name: 美國商品期貨交易委員會（CFTC）新聞稿 8302-20（2020-11-04）
    url: https://www.cftc.gov/PressRoom/PressReleases/8302-20
    note: 2026-12-10 讀取，核對 KalshiEX 取得指定合約市場資格
  - name: CFTC 新聞稿 8957-24（2024-08-29）
    url: https://www.cftc.gov/PressRoom/PressReleases/8957-24
    note: 2026-12-10 讀取，核對 Kalshi Klear 登記為衍生性商品結算機構
  - name: CFTC 新聞稿 8478-22（2022-01-03）
    url: https://www.cftc.gov/PressRoom/PressReleases/8478-22
    note: 2026-12-11 讀取，核對 140 萬美元罰款與結束不合規市場的要求
  - name: Fox Business 對 2024 年美國大選一位大額交易人的報導（2024-11-09）
    url: https://foxbusiness.com/media/election-bettor-whale-made-much-more-trump-win-than-originally-thought-analysis-shows
    note: 媒體報導，引述鏈上分析公司 Chainalysis。2026-12-10 讀取，核對追出第 10 個位址的說法；分析公司原文未取得
  - name: 司法院裁判書系統，臺灣橋頭地方法院 115 年度選簡字第 1 號刑事簡易判決（2026-08-26）
    url: https://judgment.judicial.gov.tw/FJUD/data.aspx?id=CTDM%2C115%2C%E9%81%B8%E7%B0%A1%2C1%2C20260826%2C1&ot=in&ty=JD
    note: 2026-12-10 讀取，核對證據清單包含銀行、交易所、登入位址紀錄與幣流分析報告
  - name: 全國法規資料庫《公職人員選舉罷免法》第 103 條之 1
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1
    note: 2026-12-11 讀取，核對以選舉或罷免結果賭博財物的刑責與網路適用範圍
---

## 白話說

想像班上合買東西。帳如果只在收錢的同學手上，其他人想核對一筆款項，就得請他查。帳若攤開來，大家就可以自己對。[預測市場網站]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }})也要記帳，因為有人買賣[寫著「會」或「不會」的憑證]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})，網站得記下錢和憑證最後到了誰手上。

美國的 Kalshi 是獲准經營這類買賣的網站，用自己的系統記帳。每題先寫好要看哪份資料，到期由網站照規則判定答案。

另一個國外網站 Polymarket 把工作分開。誰想買、誰願意賣，先由網站配對。成交後，錢轉去了哪裡、誰手上有幾份憑證，才寫進[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})這本大家都能核對的帳本。

上圖把換到的三件事和付出的三個代價攤開來看。這樣做可以用[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})跨地收付。例如[美元穩定幣]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})力求讓每枚維持一美元，平台不用在每個國家各找一家銀行合作。答案確定後，程式照規則分錢，大家都能查到紀錄。三個代價是：一個人可以開很多個帳號，現實中誰贏了仍要帳本以外的人認定，各地的法規照樣適用。帳上看得到的只有錢的去向。

## 一個例子

帳上每一串用來收付的代號叫作[地址]({{ '/education/crypto/wiki/address/' | relative_url }})。假設你數出十個地址，你會把它讀成十個人各自做了判斷嗎？

二〇二四年美國大選後，依媒體報導，一家專門追查公開帳本的公司發現，同一位交易人用了 10 個地址。這件事同時示範了好處和代價。帳本公開，所以事後追得出來。地址不記名，所以事前沒有人看得出那是同一個人，直接數地址就會多算人。

## 往深一層

**兩種結算。**成交後照規則把錢與憑證交給各方，叫作[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})。監管美國這類市場的[美國商品期貨交易委員會]({{ '/education/crypto/wiki/who-is-who/' | relative_url }})（CFTC）在 2020 年 11 月核准經營交易場所的 KalshiEX 為指定合約市場（designated contract market），2024 年 8 月它的關係企業 Kalshi Klear 登記為負責算清雙方應收應付的結算機構（derivatives clearing organization）。Polymarket 的文件則寫 orders are created offchain, matched by an operator, and settled onchain。

**鏈上查得到什麼。**

| 想查的事 | 查得到嗎 |
|---|---|
| 某一筆成交、哪個地址持有幾份 | 可以 |
| 過去每筆成交的價格 | 可以，要自己從交易紀錄回算 |
| 某一刻有哪些掛單、畫面顯示幾 % | 不行，沒成交就不上鏈 |
| 市場採用的結案答案 | 可以，但不等於現實答案 |
| 價格準不準、現實中誰贏 | 不行 |

**監管沒有因此消失。**2022 年 1 月，CFTC 命 Polymarket 的營運公司繳 140 萬美元罰款，並結束不合規的市場。

## 容易誤會的地方

- 公開的是帳，不是身分。但不記名也不等於查不到：橋頭地方法院那件判決的證據清單裡，有銀行與交易所的開戶和交易紀錄、登入的網路位址，以及幣流分析（追查錢在地址間怎麼流）報告，兩頭接得起來。
- 帳沒被改，不代表答案是對的。答案由[另一套程序]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})帶上鏈，[公開帳本保證的範圍]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})到此為止。
- [交易量]({{ '/education/crypto/wiki/price-and-volume/' | relative_url }})和地址數都推不出有多少個獨立的判斷。

## 自己查證

- 用上面的案例算算：如果每個地址都當成一個人，同一個人用十個地址，會多算幾個人？十減一，多算九個。
- 到司法院裁判書系統查「115 年度選簡字第 1 號」，看證據清單列了哪些紀錄。
- （進階）讀 CFTC 的三份新聞稿（8302-20、8957-24、8478-22），標題就寫明了核准、登記與罰款。
- （進階）讀 Kalshi〈Market Outcomes〉，找 Kalshi determines the market's outcome 這一句。

## 在台灣

全球連得上，不等於各地都合法。在台灣，拿選舉結果賭財物有刑責，這類市場是拿來看、拿來研究的，不是拿來玩的。界線見[台灣選舉預測的法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
