---
layout: wiki-entry
wiki: web3
wiki_id: price-and-volume
title: 畫面上的價格與交易量，各在算什麼？
summary: 畫面上的價格多半是買賣報價的中間值，未必有人用它成交，交易量則是轉手金額的累計，不等於押了多少錢或有多少人。
description: 分清最高買價、最低賣價、最近成交價與畫面上的中間價，動手算一題價差，再用同一份額多次轉手的例子，說明為什麼累計成交金額不能直接當成參與人數、背書的資金或預測準確度。
aliases: [交易量, 成交價, 中間價, 委託簿, 買賣價差, Trading Volume, Order Book]
plain_title: 截圖寫著 62%，真的有人用這個價錢買過嗎？
needs: 會算兩個數的平均就能讀
prereq: [prediction-platforms]
takeaways:
  - 買方出價、賣方開價和成交價可能不同
  - 截圖顯示的可能是兩個報價的平均
  - 同一份憑證每轉手一次，金額就再算一次
category: prediction
order: 13
verified: 2026-12-10
permalink: /education/crypto/wiki/price-and-volume/
nav_active: education
related: [prediction-market, yes-no-shares, price-as-information, why-on-chain, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#volume
    note: 專欄把同一時間的買價、賣價與上一筆成交價放在一起，並列出各縣市累積交易量的表。
sources:
  - name: Polymarket 官方文件〈Prices & Orderbook〉（網頁存檔 2026-11-08）
    url: https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook
    note: 依 2026-11 的存檔內容，核對畫面顯示中間價、價差超過 0.10 美元改顯示上一筆成交價
  - name: Polymarket 官方文件〈Order Lifecycle〉（網頁存檔 2026-11-28）
    url: https://web.archive.org/web/20261128000551/https://docs.polymarket.com/concepts/order-lifecycle
    note: 依 2026-11 的存檔內容，核對買賣單在鏈下建立與配對、成交後才在鏈上結算
---

## 白話說

群組裡的截圖寫著「當選機率 62%」。你以為有人花了 62 美分，但這個價格可能一次也沒成交過。

想想二手書：有人開價想買，也有人覺得這個價太低，寧可留著。這裡買賣的是[寫著「會當選」的憑證]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})，猜對能換回一美元。兩人對當選的把握不同，願意接受的價錢也可能不同。

[Polymarket]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) 是國外買賣這類憑證的網站。網站把還在等人接受的出價寫在同一張清單上，叫作「委託簿」（order book）。看這張清單和最近的成交紀錄，可以讀出三個不同的數字：

- **最高買價**是買方現在最多願意花多少。
- **最低賣價**是賣方現在最少願意收多少。
- **上一筆成交價**是最近一次雙方都同意、真的付了的價錢。

前兩個數字來自還在等人接受的報價，第三個來自已經發生的交易。依網站文件，畫面顯示的是前兩個數字的平均，叫作中間價。這兩個報價相差超過 10 美分（0.10 美元）時，才改顯示上一筆成交價。

## 一個例子

假設買方最多出 58 美分，賣方最少要 66 美分，最近一次成交是 55 美分。兩個報價相差 8 美分，沒超過 10 美分。把 58 和 66 加起來除以二，中間價是 62 美分，畫面就顯示 62%。可是最近真的成交的價格是 55 美分，此刻想買的人最多也只肯出 58 美分。這些都是示意數字。

交易量又在數什麼？假設早上甲把一份寫著「會」的憑證賣給乙，收了 60 美分。傍晚乙把同一份賣給丙，收了 62 美分。這一天總共轉手 1.22 美元，到了晚上，丙手上仍只有那一份。

## 往深一層

最高買價和最低賣價的差距叫買賣價差（spread）。價差越大，「現在的價格」就越模糊。冷門的題目，或局勢正在變的時候，畫面上的數字和實際成交價可以差一大截，專欄談價格與交易量的那一節記錄過一個實例。

交易量有三個讀法要記得：

1. **它是轉手了多少，不是押了多少。**同一筆錢買進、賣出、再買進，每次都累加。
2. **它是累積數字。**結果揭曉之後的成交也算在內，不代表事前就有這麼多。
3. **它不等於人數。**一個人可以用好幾個收付款的[地址]({{ '/education/crypto/wiki/address/' | relative_url }})。

以這次台灣 22 個縣市長的題目為例，累積交易量合計約 2,121 萬美元，其中台北一題約占七成，多數縣市的題目其實很冷門。這些數字取自 Polymarket 公開資料，由 AI 工具整理，尚未用官方資料逐筆核對，表格見[專欄]({{ '/technical/taiwan-election-polymarket-scorecard/#volume' | relative_url }})。

事後能還原多少也有限。成交會寫進[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})這本公開帳本，可以[事後查交易紀錄]({{ '/education/crypto/wiki/why-on-chain/' | relative_url }})。還沒成交的出價和取消的出價，只留在網站自己的系統。當時若沒有人把委託簿存下來，那一刻的中間價就還原不了。

## 容易誤會的地方

- 「有兩千萬美元替這個價格背書」是誤讀。交易量大只代表轉手多，推不出有多少人相信同一個答案，也不保證答對。
- 比較兩張圖之前，先看交易量的單位是份數還是金額，期間是今天還是開題以來。
- 引用價格要寫清楚是哪一種、哪一刻留下的。少了時間，一個百分比幾乎沒辦法事後檢驗。

## 自己查證

- 動手算：最高買價 30 美分、最低賣價 44 美分、上一筆成交 41 美分。照上面的規則，畫面顯示多少？答案是 41 美分。價差 14 美分超過 0.10 美元，所以不顯示中間價 37 美分。
- 再算一題：一份份額一天內以 50、52、55 美分轉手三次，交易量是多少、市場上有幾份？答案是 1.57 美元、一份。
- 讀專欄裡各縣市累積交易量的那張表，對照上面三個讀法。

這些練習只需要紙筆。在台灣不能對選舉下注，界線見[台灣選舉預測的法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
