---
layout: wiki-entry
wiki: web3
wiki_id: why-on-chain
title: 預測市場放上區塊鏈，換到什麼、付出什麼？
summary: 上鏈換到跨地收付、照規則兌回與事後可查的帳，付出的是身分難確認、答案仍要鏈外的人認定，以及各地監管照樣適用。
description: 比較持牌交易所自己結算，以及買賣在鏈下配對、成交後在鏈上結算的兩種做法。用一個事後被追出十個位址的案例，看清公開帳本查得到哪些事、查不到哪些事，以及為什麼連得上不等於合法。
aliases: [鏈上結算, 鏈下撮合, Onchain Settlement, Kalshi, Polymarket]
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
    note: 2026-12-10 讀取，核對 140 萬美元罰款與結束不合規市場的要求
  - name: Fox Business 對 2024 年美國大選一位大額交易人的報導（2024-11-09）
    url: https://foxbusiness.com/media/election-bettor-whale-made-much-more-trump-win-than-originally-thought-analysis-shows
    note: 媒體報導，引述鏈上分析公司 Chainalysis。2026-12-10 讀取，核對追出第 10 個位址的說法；分析公司原文未取得
  - name: 司法院裁判書系統，臺灣橋頭地方法院 115 年度選簡字第 1 號刑事簡易判決（2026-08-26）
    url: https://judgment.judicial.gov.tw/FJUD/data.aspx?id=CTDM%2C115%2C%E9%81%B8%E7%B0%A1%2C1%2C20260826%2C1&ot=in&ty=JD
    note: 2026-12-10 讀取，核對證據清單包含銀行、交易所、登入位址紀錄與幣流分析報告
  - name: 全國法規資料庫《公職人員選舉罷免法》第 103 條之 1
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1
    note: 2026-12-10 讀取，核對以選舉或罷免結果賭博財物的刑責與網路適用範圍
---

## 白話說

同一道題，可以開在一家持牌交易所裡，也可以開在區塊鏈上。兩邊都有人買賣、都有輸贏，差別在帳記在哪裡、錢怎麼收付、答案誰說了算。

美國的 Kalshi 走第一條路：帳記在交易所自己的體系裡，每道題先寫好採用哪個資料來源，到期後由它判定結果。Polymarket 走混合的路：買賣單由平台在區塊鏈外配對，成交之後，款項怎麼移動、誰持有幾份[份額]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})，才寫進人人都能核對的公開帳本。

上圖把這筆交換攤開。換到三件事：用[美元穩定幣]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})收付，也就是價值盯住美元的數位貨幣，不必一國一國去接銀行；份額照合約規則兌回，任何人都能核對；帳是公開的，事後查得到。付出三個代價：一個人可以開很多帳號；誰贏仍要鏈外的人認定；各地的法規照樣適用。

## 一個例子

二〇二四年美國大選後，依媒體報導，鏈上分析公司事後追出同一位交易人用了 10 個位址。這件事同時示範了好處和代價：帳本公開，所以追得出來；位址不記名，所以事前沒有人看得出那是同一個人。

如果只數位址，會以為有十個人各自做了判斷。

## 往深一層

**兩種結算。**美國商品期貨交易委員會（CFTC）在 2020 年 11 月核准 KalshiEX 為指定合約市場（designated contract market），2024 年 8 月它的關係企業 Kalshi Klear 登記為結算機構（derivatives clearing organization）。Polymarket 的文件則寫 orders are created offchain, matched by an operator, and settled onchain。

**鏈上查得到什麼。**

| 想查的事 | 查得到嗎 |
|---|---|
| 某一筆成交、誰持有幾份 | 可以 |
| 過去每筆成交的價格 | 可以，要自己從交易紀錄回算 |
| 某一刻有哪些掛單、畫面顯示幾 % | 不行，沒成交就不上鏈 |
| 市場採用的結案答案 | 可以，但不等於現實答案 |
| 價格準不準、現實中誰贏 | 不行 |

**監管沒有因此消失。**2022 年 1 月，CFTC 命 Polymarket 的營運公司繳 140 萬美元罰款，並結束不合規的市場。

## 容易誤會的地方

- 公開的是帳，不是身分。但不記名也不等於查不到：橋頭地方法院那件判決的證據清單裡，有銀行與交易所的開戶和交易紀錄、登入的網路位址，以及幣流分析報告，兩頭接得起來。
- 帳沒被改，不代表答案是對的。答案由[另一套程序]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})帶上鏈，[公開帳本保證的範圍]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})到此為止。
- [交易量]({{ '/education/crypto/wiki/price-and-volume/' | relative_url }})和位址數都推不出有多少個獨立的判斷。

## 自己查證

- 讀 CFTC 的三份新聞稿（8302-20、8957-24、8478-22），標題就寫明了核准、登記與罰款。
- 讀 Kalshi〈Market Outcomes〉，找 Kalshi determines the market's outcome 這一句。
- 到司法院裁判書系統查「115 年度選簡字第 1 號」，看證據清單列了哪些紀錄。

## 在台灣

全球連得上，不等於各地都合法。在台灣，拿選舉結果賭財物有刑責，這類市場是拿來看、拿來研究的，不是拿來玩的。界線見[台灣選舉預測的法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
