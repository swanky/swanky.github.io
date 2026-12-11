---
layout: wiki-entry
wiki: web3
wiki_id: prediction-platforms
kind: term
title: 預測市場平台是什麼（Polymarket、Kalshi）
summary: 預測市場平台是讓人用錢買賣「某件事會／不會發生」憑證的網站，價格反映買賣的人當時怎麼猜；在台灣，用它賭選舉結果有刑責。
description: 新聞截圖上的 Polymarket、Kalshi 是什麼？它們是誰、美國由哪個機關管、名冊上列的是哪家公司，以及在台灣的法律狀態。本條目不教使用方法。
aliases: [預測平台, 預測市場, 事件合約, Polymarket, Polymarket US, Kalshi, QCX, CFTC, prediction market, event contract]
category: prediction
order: 17
verified: 2026-12-11
permalink: /education/crypto/wiki/prediction-platforms/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 截圖上的價格是怎麼來的
  - 美國誰在管、名冊列了誰
  - 這類平台在台灣的法律狀態
analogy:
  title: 園遊會前的二手雨衣價目牌
  text: 園遊會還沒開始，同學就注意到二手雨衣的成交價漲了。他猜大家越來越擔心下雨。價目牌透露的是買賣雙方當時肯接受的價格，沒有人拿它去問過每位同學。預測市場的畫面也有這個特點，價格留下線索，想知道有多少人這樣想，得另外去數。
confused:
  - name: 民意調查
    text: 民調要去問人，再整理回答。預測市場顯示的是買賣形成的價格，沒有人去問過每一個人。
  - name: 賭場
    id: prediction-market-vs-casino
    text: 兩邊都有人輸錢贏錢。賭場的賠率開局前就訂好，預測市場的價格會跟著場外的消息變動。法律怎麼看是另一回事。
  - name: Polymarket 與 Polymarket US
    text: 美國監管名冊上列的是以 Polymarket US 名義營運的 QCX 公司。2022 年被美國主管機關處罰的是另一家公司 Blockratize，它當時用 Polymarket 的名義營運。
related: [prediction-market, yes-no-shares, prediction-market-vs-casino, taiwan-legal-boundary, why-on-chain]
sources:
  - name: 美國商品期貨交易委員會（CFTC），預測市場說明頁
    url: https://www.cftc.gov/LearnandProtect/PredictionMarkets
    note: 2026-12-11 讀取，核對事件合約的說法、價格反映交易者認為的發生機率、固定給付（通常 1 美元）與到期日、以及指定合約市場自訂並執行規則。
  - name: 美國商品期貨交易委員會，指定合約市場（DCM）名冊
    url: https://www.cftc.gov/IndustryOversight/IndustryFilings/TradingOrganizations?Show_All=1&col=Organization&dir=DESC
    note: 2026-12-11 讀取，核對 Kalshi（Designated，2020-11-03）與 QCX LLC d/b/a Polymarket US（Designated，2025-07-09），備註欄寫 QCX LLC 現以 Polymarket US 的名義營運。
  - name: 美國商品期貨交易委員會新聞稿 8478-22（2022-01-03）
    url: https://www.cftc.gov/PressRoom/PressReleases/8478-22
    note: 2026-12-11 讀取，核對對象為 Blockratize, Inc. d/b/a Polymarket、事由為未取得指定合約市場或交換執行設施的資格而提供事件型二元選擇權合約、民事罰款 140 萬美元。
  - name: 全國法規資料庫，《公職人員選舉罷免法》第 103 條之 1
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1
    note: 2026-12-11 讀取現行條文，逐字核對第二項以網際網路等方法、以選舉罷免結果為標的賭博財物的規定與第一項刑度。
  - name: 全國法規資料庫，《中華民國刑法》第 266 條
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=266
    note: 2026-12-11 讀取現行條文，逐字核對第二項以網際網路等方法賭博財物的規定。
---
## 白話說

班群傳來一張圖，標題問「某隊會拿冠軍嗎？」，底下有個會變的價格。圖上如果寫著 Polymarket 或 Kalshi，那是預測市場平台的名字，兩家都在國外。

這類平台把一件還沒發生的事寫成題目，讓人買賣[「會」和「不會」兩種憑證]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})。題目最後判定為「會」，拿著「會」的人才能按約定領錢。事情還沒發生，買賣的人先談出了價格。美國主管機關的說明寫，這個價格反映交易的人認為事情多可能發生。

## 一個例子

假設校刊要引用一張決賽前的截圖。編輯原本寫「大部分同學都支持這隊」，你可以請他指出圖上哪裡寫了受訪人數。圖裡如果只有題目、時間和價格，最多只能說當時買賣的人怎麼看那一隊的勝算。想知道同學喜歡哪一隊，得去問同學。

## 要注意的地方

- **在美國誰管。**這類交易由美國商品期貨交易委員會（CFTC）監管。它的名冊列出取得資格的交易場所。上面有 Kalshi（2020 年 11 月列入），也有 QCX 公司（2025 年 7 月列入），備註寫它以 Polymarket US 的名義營運。
- **同一個名字不等於同一家公司。**2022 年 1 月，CFTC 處罰過當時以 Polymarket 名義營運的 Blockratize 公司，罰款 140 萬美元，理由是沒有取得資格就提供這類合約。看到 Polymarket 這個名字，不能直接當成「在名冊上」。
- **美國的名冊回答不了台灣的問題。**在台灣，用網路拿財物賭公職選舉、罷免結果，依《公職人員選舉罷免法》第 103 條之 1 有刑責。題目和選舉無關時，《刑法》第 266 條也有處罰網路賭博財物的規定。把選舉預測貼出去或引述，另有民調發布的規定，見[台灣的法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
- 本條目只介紹這類平台是什麼、誰在管，不教怎麼用。上面的法律說明只核對列出的條文，沒寫到的事不代表可以做，也不是法律意見。

## 往深一層

CFTC 的說明把這類商品叫事件合約（event contract）。合約有固定的給付（通常是 1 美元）和到期日，猜中的在結算時領到給付，猜錯的賠掉投入的錢。

名冊的正式名稱是指定合約市場（designated contract market）。列入的交易場所要自己訂規則並執行，CFTC 再監督整個市場。
