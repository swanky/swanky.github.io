---
layout: wiki-entry
wiki: web3
wiki_id: prediction-market
title: 預測市場是什麼？從一道是非題看懂價格
summary: 預測市場把未來的事寫成有期限、到時能對答案的題目，讓看法不同的人出價，旁觀者能從價格讀出市場傾向哪個答案。
description: 用「明天會下雨嗎」這道題，讀懂預測市場的題目、期限與判定依據，再把一道題從出價到入帳拆成五步，看清哪幾步記在區塊鏈上、答案由誰認定，以及七成為什麼只是近似。
aliases: [預測市場, Prediction Market, 事件合約]
plain_title: 看一張「明天會下雨嗎」的價格圖，能看出什麼？
needs: 會看百分比就能讀
prereq:
takeaways:
  - 題目要寫清楚何時、去哪裡對答案
  - 七成是從價格讀出的估計
  - 公開帳本能查錢的去向，雨量要另外查
category: prediction
order: 1
verified: 2026-12-10
permalink: /education/crypto/wiki/prediction-market/
nav_active: education
related: [yes-no-shares, price-and-volume, why-on-chain, uma-optimistic-oracle, calibration, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#what
    note: 專欄用一道選舉是非題，示範怎麼從份額價格讀出市場的看法。
figure:
  src: /assets/img/diagrams/web3-wiki/trade-stages.svg
  width: 1064
  height: 326
  src_m: /assets/img/diagrams/web3-wiki/trade-stages-m.svg
  width_m: 400
  height_m: 784
  alt: Polymarket 交易流程分五步。第一步，交易者依消息判斷，決定願出多少錢並下單。第二步，鏈下平台配對買賣單，價格對上就撮合成交。第三步，在鏈上移轉款項與份額，去向人人都能核對。第四步，由人與制度認定結果，有人提出答案，依市場規則定案。第五步，在鏈上兌回，勝出的份額每份可換回 1 美元。
  caption: 五步裡第三步和第五步記在公開帳本上，事件的答案要靠第四步另外認定。
illus:
  src: /assets/img/web3-wiki/prediction-market.webp
  alt: "AI 生成插畫：一台機台上有兩根一高一低的發光光柱，實習生史旺姬把一枚代幣投進較高的那根，戴白色笑臉大帽的老師抬頭指著上方一條起伏的金色價格曲線。"
sources:
  - name: Polymarket 官方文件〈Positions & Tokens〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens
    note: 依 2026-11 的存檔內容，核對是非兩種份額與結算金額
  - name: Polymarket 官方文件〈Order Lifecycle〉（網頁存檔 2026-11-28）
    url: https://web.archive.org/web/20261128000551/https://docs.polymarket.com/concepts/order-lifecycle
    note: 依 2026-11 的存檔內容，核對買賣單在鏈下建立、由營運者配對、成交後在鏈上結算
  - name: Polymarket 官方文件〈Resolution〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution
    note: 依 2026-11 的存檔內容，核對保證金通常 750 美元、2 小時異議期、第二次被異議才交付投票
  - name: Polymarket 官方文件〈Negative Risk〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220436/https://docs.polymarket.com/concepts/negative-risk
    note: 依 2026-11 的存檔內容，核對多個結果的題目綁成只有一個會成立
  - name: Wolfers 與 Zitzewitz〈Interpreting Prediction Market Prices as Probabilities〉（舊金山聯邦準備銀行工作論文 2006-11）
    url: https://www.frbsf.org/research-and-insights/publications/working-papers/interpreting-prediction-market-prices-as-probabilities/
    note: 2026-12-10 讀取摘要，核對價格通常接近交易者看法的平均、有時帶偏差
---

## 白話說

假設明天運動會，你想知道會不會下雨。班上每個人都能猜，但要怎麼看出大家有幾分把握？預測市場（prediction market）把「接下來會怎樣」寫成一道有期限、到時能對答案的題目，再讓人替兩種憑證開價，一張寫「會」，另一張寫「不會」。

一張憑證叫作一份。題目一開始就寫好期限和查答案的方法。答案揭曉後，[猜中的那一種]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})每份能換回 1 美元，猜錯的就歸零。在那之前，兩種憑證各值多少由買賣雙方決定。沒參與買賣的人也讀得到一件事：在那個時間點，出錢的人合起來比較看好哪個答案。

## 一個例子

假設題目問「明天會下雨嗎」，約好只看指定氣象測站當天的雨量紀錄。傍晚雲變厚了，「會」從 50 美分漲到 70 美分（示意價格）。猜中能換回 1 美元，現在的價格相當於它的七成，可以粗略讀成市場估計下雨的機會約七成。

隔天你家巷口真的下雨，指定的測站卻沒記到雨量。這一題仍算「不會」。市場猜的是題目指定的那份紀錄，你窗外的天氣不算數。看價格前，先問一句：大家猜的是哪裡的雨？

## 往深一層

[Polymarket]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) 是國外買賣「會／不會」憑證的網站。上圖的五格說明一道題從出價到入帳的經過。

1. 交易者依消息各自出價，沒有人保證他們的消息是對的。
2. 買賣單先交給網站配對，這一步在[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})這本公開帳本以外進行。官方文件的原話是 orders are created offchain, matched by an operator, and settled onchain。
3. 成交後，款項與份額的移轉才寫上區塊鏈。
4. 誰把測站的紀錄帶進帳本？這種把外界答案帶進來的機制叫[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})。平台採用[由 UMA 設計的認定程序]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})：提出答案的人先押一筆[保證金]({{ '/education/crypto/wiki/staking-bond/' | relative_url }})，答錯可能失去這筆錢。依文件，通常押 750 美元。2 小時內沒人反對就採用，連續兩次有人提出異議，才由把 UMA [代幣]({{ '/education/crypto/wiki/token/' | relative_url }})鎖在系統裡的人投票。
5. 答案定了才按規則[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})，勝出的份額在公開帳本上換回錢。

候選人超過兩位的選舉，平台是每個結果各開一題，再綁成只有一個會成立，文件稱為 negative risk。

把價格讀成機率是近似。經濟學者 Wolfers 與 Zitzewitz 的結論是，價格通常接近交易者看法的平均，偏多少要看大家多怕風險、看法多分歧。

## 容易誤會的地方

- 七成不代表七成的人選了「會」。它是出錢的人互相拉扯出來的價格。
- 七成也不是保證。說三成的事本來就該偶爾發生，準不準要攤開很多題一起檢驗，方法見[校準]({{ '/education/crypto/wiki/calibration/' | relative_url }})。
- 「記在區塊鏈上」只涵蓋第三步和第五步。當時有哪些掛單（還沒成交的出價）、[畫面上顯示的是哪一種價格]({{ '/education/crypto/wiki/price-and-volume/' | relative_url }})、現實中誰贏，帳本都答不了。

## 自己查證

- 同一個來源說過十次「七成會發生」，如果估得準，大約會落空幾次？十次的三成是三次。一次也沒落空，可能是它估得太保守。
- [專欄的成績單]({{ '/technical/taiwan-election-polymarket-scorecard/#scorecard' | relative_url }})把 22 個縣市投票日早上的價格和開票結果列成一張表，可以逐題對照。價格取自 Polymarket 公開歷史價格，由 AI 工具整理，尚未用官方資料逐筆核對。
- （進階）讀 Wolfers 與 Zitzewitz 的論文摘要，找 useful (albeit sometimes biased) estimates of average beliefs，看作者替「價格等於機率」加了什麼保留。

## 在台灣

拿選舉結果賭財物在台灣有刑責，所以在台灣，預測市場是拿來看、拿來研究的，不是拿來玩的。界線整理在[台灣選舉預測的法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
