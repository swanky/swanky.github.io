---
layout: wiki-entry
wiki: web3
wiki_id: prediction-market-vs-casino
title: 預測市場跟賭場輪盤差在哪裡？
summary: 兩邊都有人輸錢贏錢，差別在輪盤的賠率寫死在規則裡，預測市場的價格會跟著場外的消息動，旁觀者讀得到也驗得了。
description: 從輪盤的固定賠率與颱風天是否停班停課，比較賭場遊戲和預測市場各自留下什麼資訊，動手算一題輪盤的期望值，再看清楚為什麼「價格有資訊」不等於「下注合法」，在台灣讀選舉行情仍要分清觀察和下注。
aliases: [預測市場與賭博, 賭場輪盤, 莊家優勢, Prediction Markets and Gambling]
category: prediction
order: 7
verified: 2026-12-10
permalink: /education/crypto/wiki/prediction-market-vs-casino/
nav_active: education
related: [prediction-market, price-as-information, brier-score, calibration, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#use
    note: 專欄示範旁觀者如何寫下事前判斷，等結果揭曉後再檢查。
figure:
  src: /assets/img/diagrams/web3-wiki/vs-casino.svg
  width: 792
  height: 264
  src_m: /assets/img/diagrams/web3-wiki/vs-casino-m.svg
  width_m: 400
  height_m: 456
  alt: 標題問：有了輸贏，還留下什麼？左邊是賭場，結果只有輸贏，一方贏了錢，另一方就輸了錢。右邊是預測市場，交易者同樣有輸有贏，但價格反映事情發生的機率，場外的人也能從成交價看出機率。
  caption: 比較時可以先問，這一局結束之後，留給場外的人什麼資訊？
sources:
  - name: 美國麻薩諸塞州博彩委員會〈輪盤遊戲規則〉
    url: https://massgaming.com/wp-content/uploads/RULES-Roulette-10-8-20.pdf
    note: 2026-12-10 讀取，核對以小球落入哪一格決定結果、單一號碼賠率 35 比 1、輪盤上有 0 與 00 兩格
  - name: Polymarket 官方文件〈Prices & Orderbook〉（網頁存檔 2026-11-08）
    url: https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook
    note: 依 2026-11 的存檔內容，核對畫面價格來自買賣雙方的報價
  - name: Wolfers 與 Zitzewitz〈Interpreting Prediction Market Prices as Probabilities〉（舊金山聯邦準備銀行工作論文 2006-11）
    url: https://www.frbsf.org/research-and-insights/publications/working-papers/interpreting-prediction-market-prices-as-probabilities/
    note: 2026-12-10 讀取摘要，核對價格通常接近交易者看法的平均、有時帶偏差
  - name: 美國商品期貨交易委員會（CFTC）新聞稿 8478-22（2022-01-03）
    url: https://www.cftc.gov/PressRoom/PressReleases/8478-22
    note: 2026-12-10 讀取，核對主管機關把這類題目當成事件型選擇權合約來管，並開罰 140 萬美元
  - name: 全國法規資料庫《公職人員選舉罷免法》第 103 條之 1
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1
    note: 2026-12-10 讀取，核對以選舉或罷免結果賭博財物的刑責與網路適用範圍
---

## 白話說

輪盤連開十次紅色，你對明天的天氣還是一無所知。

賭場的輪盤，輸贏由小球停在哪一格決定，賠率寫死在規則裡。桌邊的人就算全部改看好紅色，紅格子的數目和賠率都不會變。一局結束，除了誰輸誰贏，沒有留下別的東西。

[預測市場]({{ '/education/crypto/wiki/prediction-market/' | relative_url }})問的是場外的一件事。買賣雙方看法不同，願意接受的價格會跟著消息變，沒參與交易的人也看得到這個價格。交易的人同樣有輸有贏，但多留下了一個可以拿來檢驗的數字。

## 一個例子

颱風快到了，你想知道明天會不會停班停課。隔壁輪盤剛剛開出什麼，對颱風往哪裡走沒有任何提示。

另一張圖記的若是「明天會停班停課嗎」的市場價格，就值得看它什麼時候變動。假如價格上升時，氣象單位剛好更新了颱風路徑，你多了一條可以核對的線索。但價格圖不會說每個人為什麼改變看法，可能只是幾個人聽到同一則傳言。要不要出門，仍得等地方政府的正式公告。[價格如何傳遞消息]({{ '/education/crypto/wiki/price-as-information/' | relative_url }})談的就是這段距離。

## 往深一層

**輪盤的賠率是算好的。**以美國麻州的官方規則為例，押單一號碼（Straight）猜中賠 35 比 1。雙零輪盤上有 1 到 36，加上 0 與 00，一共 38 格。每押 1 元，平均結果是：

35 × 1/38 − 1 × 37/38 = −2/38，大約 −5.3%

這個差額叫莊家優勢（house edge）。玩家的對手是賭場，賠率不隨任何消息改變，玩得越久，結果越貼近這個數字。

**預測市場沒有固定賠率。**對手是其他交易者，價格是買方和賣方的報價撮合出來的，有新消息就會動。就金錢而言，交易者之間仍是你賺我賠。

**各地的法律怎麼看是另一回事。**美國主管機關把這類題目當成事件型的選擇權合約來管，Polymarket 的營運公司在 2022 年因為沒有取得資格被罰 140 萬美元。在台灣，對選舉結果賭財物就是犯罪。

## 容易誤會的地方

- 「預測市場不是賭博」說得太滿。對出錢的人來說，它有輸有贏；在法律上，各地的認定也不同。兩者的差別在有沒有留下可用的資訊，至於它算資訊工具還是博彩，本條目不下結論。
- 價格有資訊，不代表價格準。要事後拿結果算分數，見 [Brier 分數]({{ '/education/crypto/wiki/brier-score/' | relative_url }})與[校準]({{ '/education/crypto/wiki/calibration/' | relative_url }})。
- 輪盤連開幾次紅色，下一次開紅色的機會並沒有改變。

## 自己查證

- 打開出處裡的麻州輪盤規則，找 Payout Odds 那張表，第一列就是 Straight 35 to 1。
- 動手算：單零輪盤只有 37 格，同樣押單一號碼，莊家優勢是多少？答案是 35/37 − 36/37 = −1/37，大約 −2.7%。
- 讀 CFTC 新聞稿 8478-22 的標題，看主管機關用什麼名稱稱呼這類題目。

## 在台灣

價格能留下資訊，不代表下注就合法。在台灣，拿選舉結果賭財物有刑責，預測市場是拿來看的，不是拿來玩的。想研究台灣的選舉案例，可以等開票後對照事前的價格與結果，並留意[選舉賭博與資料發布的規定]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
