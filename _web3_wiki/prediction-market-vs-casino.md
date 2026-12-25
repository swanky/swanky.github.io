---
layout: wiki-entry
wiki: web3
wiki_id: prediction-market-vs-casino
title: 預測市場跟賭場輪盤差在哪裡？
kt: 預測市場｜跟賭場輪盤｜差在哪裡？
summary: 兩邊都有人輸錢贏錢，差別在輪盤的賠率寫死在規則裡，預測市場的價格會跟著場外的消息動，旁觀者讀得到也驗得了。
description: 從輪盤的固定賠率與颱風天是否停班停課，比較賭場遊戲和預測市場各自留下什麼資訊，動手算一題輪盤的期望值，再看清楚為什麼「價格有資訊」不等於「下注合法」，在台灣讀選舉行情仍要分清觀察和下注。
aliases: [預測市場與賭博, 賭場輪盤, 莊家優勢, Prediction Markets and Gambling]
plain_title: 輪盤和天氣預測都有輸贏，旁觀的人能看出什麼？
needs: 不用任何基礎
prereq:
takeaways:
  - 輪盤的賠率由規則訂好
  - 預測價格會隨場外消息變動
  - 讀價格和拿財物下注有不同的法律界線
starter: true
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
    note: 2026-12-11 讀取，核對主管機關把這類題目當成事件型選擇權合約來管，並開罰 140 萬美元
  - name: 全國法規資料庫《公職人員選舉罷免法》第 103 條之 1
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1
    note: 2026-12-11 讀取，核對以選舉或罷免結果賭博財物的刑責與網路適用範圍
---

## 白話說

輪盤連開十次紅色，你對明天的天氣還是一無所知。賭場的小球停在哪一格，決定這一局誰贏。猜中能拿多少錢叫「賠率」，遊戲開始前就訂好了。桌邊的人就算全改看好紅色，紅格子的數目和賠率都不會變。一局結束，除了誰輸誰贏，沒有留下別的東西。

[預測市場]({{ '/education/crypto/wiki/prediction-market/' | relative_url }})問的是場外的事，例如「明天會下雨嗎」。假設猜中的憑證每份能換回一美元，原本覺得不會下雨的人看了天氣預報，可能願意為「會」出更高的價。交易的人同樣有輸有贏。不同的是，旁觀的人看到價格變了，多了一個能在明天對答案的數字。

## 一個例子

颱風快到了，你想知道明天會不會停班停課。隔壁輪盤剛剛開出什麼，對颱風往哪裡走沒有任何提示。

如果朋友傳來一張「明天會停班停課嗎」的價格圖，可以先看圖上幾點開始漲。假如價格上升時，氣象單位剛好更新了颱風路徑，你多了一條可以核對的線索。但價格圖不會說每個人為什麼改變看法，可能只是幾個人聽到同一則傳言。要不要出門，仍得等地方政府的正式公告。[價格如何傳遞消息]({{ '/education/crypto/wiki/price-as-information/' | relative_url }})談的就是這段距離。

## 往深一層

**輪盤的賠率是算好的。**以美國麻州的官方規則為例，押單一號碼（Straight）猜中賠 35 比 1。雙零輪盤上有 1 到 36，加上 0 與 00，一共 38 格。每押 1 元，平均結果是：

35 × 1/38 − 1 × 37/38 = −2/38，大約 −5.3%

玩家每押一元，平均少約 5.3%。從賭場這一邊看，這個比例叫莊家優勢（house edge）。玩家的對手是賭場，賠率不隨任何消息改變，這個百分比說的是大量獨立回合中每押一元的平均損益，單局仍有輸贏。

**預測市場沒有固定賠率。**對手是其他交易者，價格是買方和賣方的報價配對成交時定下來的，有新消息就可能變動。就金錢而言，交易者之間仍是你賺我賠。

**各地的法律怎麼看是另一回事。**[Polymarket]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) 是國外買賣「會／不會」憑證的網站。它的題目事先約好兩種給付結果，哪種生效取決於事件有沒有發生。監管這類交易的[美國商品期貨交易委員會]({{ '/education/crypto/wiki/who-is-who/' | relative_url }})（CFTC）在這件案子裡稱它們為事件型二元選擇權合約。2022 年，營運公司因未取得所需資格被罰 140 萬美元。在台灣，對選舉結果賭財物就是犯罪。

## 容易誤會的地方

- 「預測市場不是賭博」說得太滿。對出錢的人來說，它有輸有贏；在法律上，各地的認定也不同。兩者的差別在有沒有留下可用的資訊，至於它算資訊工具還是博彩，本條目不下結論。
- 價格有資訊，不代表價格準。要事後拿結果算分數，可以用衡量預測離結果多遠的 [Brier 分數]({{ '/education/crypto/wiki/brier-score/' | relative_url }})與[校準]({{ '/education/crypto/wiki/calibration/' | relative_url }})。
- 輪盤連開幾次紅色，下一次開紅色的機會並沒有改變。

## 自己查證

- 動手算：單零輪盤只有 37 格，同樣押單一號碼，玩家平均每押一元的損益是多少？答案是 35/37 − 36/37 = −1/37，大約 −2.7%，莊家優勢約為 2.7%。
- （進階）打開出處裡的麻州輪盤規則，找 Payout Odds 那張表，第一列就是 Straight 35 to 1。
- （進階）讀 CFTC 新聞稿 8478-22 的標題，看主管機關用什麼名稱稱呼這類題目。

## 在台灣

價格能留下資訊，不代表下注就合法。在台灣，拿選舉結果賭財物有刑責，預測市場是拿來看的，不是拿來玩的。想研究台灣的選舉案例，可以等開票後對照事前的價格與結果，並留意[選舉賭博與資料發布的規定]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
