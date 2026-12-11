---
layout: wiki-entry
wiki: web3
wiki_id: price-as-information
title: 價格怎麼把不同人知道的事傳出去？
summary: 每個人只看得到一小塊，當有人根據手上的消息改變出價，其他人不必知道原因，也能從價格察覺情況變了。
description: 從海耶克一九四五年談錫價的例子，看懂一個數字如何傳遞分散在各地的消息，再用小吃店採買的情境，分清價格能提醒你的事和它說不出的原因，以及這套想法搬到預測市場之後為什麼仍要事後對答案。
aliases: [價格訊號, 分散知識, 海耶克, Friedrich Hayek, The Use of Knowledge in Society]
plain_title: 香菜突然變貴，光看價格能知道什麼？
needs: 不用任何基礎
prereq:
takeaways:
  - 價格能提醒你調整用量
  - 同一次漲價，可能有不同原因
  - 市場的判斷準不準，要等結果揭曉
starter: true
category: prediction
order: 4
verified: 2026-12-10
permalink: /education/crypto/wiki/price-as-information/
nav_active: education
related: [wisdom-of-crowds, prediction-market, price-and-volume, election-night-prices, calibration]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#volume
    note: 專欄拆開最高買價、最低賣價與成交價，說明你看到的是哪一種價格訊號。
sources:
  - name: 海耶克〈The Use of Knowledge in Society〉（American Economic Review 35 卷 4 期，1945 年 9 月，頁 519–530）
    url: https://www.econlib.org/library/Essays/hykKnw.html
    note: 2026-12-10 讀取原文，核對第五節的錫價例子，以及 economy of knowledge 與 telecommunications 兩處原句
  - name: Wolfers 與 Zitzewitz〈Interpreting Prediction Market Prices as Probabilities〉（舊金山聯邦準備銀行工作論文 2006-11）
    url: https://www.frbsf.org/research-and-insights/publications/working-papers/interpreting-prediction-market-prices-as-probabilities/
    note: 2026-12-10 讀取摘要，核對作者回應 Manski 2004 年的質疑，以及價格通常接近交易者看法的平均、有時帶偏差
---

## 白話說

假設你做東西要用到一種金屬，叫作錫。今天的錫比昨天貴。是礦場出了事，還是有人替錫找到新用途，想買的人變多了？你可能一時打聽不到原因，但已經有理由省著用，或改找別的材料。

研究價格的經濟學家海耶克（Friedrich Hayek）在一九四五年用錫舉例。他想回答一個問題：每個人只握有零碎的一小塊消息，沒有人看得到全貌，大家怎麼協調？他的答案是價格。礦場的人知道開採順不順，用錫的人知道自己需要多少。即使大家沒辦法坐下來交換消息，有人改變出價，其他人看到新價格，也能調整自己的決定。

## 一個例子

假設你幫家裡的小吃店收菜，進貨單上，同樣一把香菜比昨天貴了一截。菜農最清楚田裡收了多少，批發商知道清晨有幾家餐館來搶貨，你只看得到自己的進貨單。光是這張單子，就足以讓你決定今天少備一點香菜。

至於原因是產地淹水，還是餐館臨時加單，兩種都說得通，進貨單上看不出來，得另外打聽。

## 往深一層

錫的例子在原文第五節。海耶克特別強調一句話：錫變稀少是因為哪一種原因，「對我們的目的並不重要」，而這一點很要緊。使用者要做對決定，只需要知道錫比以前難取得，不需要知道為什麼。

他把這種省事稱為 economy of knowledge，意思是每個人只要知道很少的事就能做出正確的行動；又把價格體系比喻成一套電信系統（a system of telecommunications），生產者只要盯著幾根指針的移動就好。

[預測市場]({{ '/education/crypto/wiki/prediction-market/' | relative_url }})把這個想法搬到「未來的事會不會發生」上：把「會」和「不會」寫成[可以買賣的憑證，叫作份額]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})，讓價格帶著眾人的消息。海耶克提出的是一種主張，沒有保證價格一定準，傳得多準還得檢驗。經濟學者 Manski 在二〇〇四年就質疑過，把價格當成機率缺少理論依據。另兩位經濟學者 Wolfers 與 Zitzewitz 的回應是，價格通常接近交易者看法的平均，但有時帶偏差。

## 容易誤會的地方

- **價格動了，不代表消息是真的。**假設有一道題問「某款限量公仔會在開賣第一天賣完嗎」，「會」的價格突然上升。有人可能親眼看到門市前排了長隊，也可能只是大家轉傳了同一張舊照片。價格只留下看法變了這件事，沒留下每個人出價的理由。
- **價格動了，也不代表很多人改變看法。**冷門的題目，幾筆交易就能推動價格。要先看[那一刻有沒有真的成交、成交了多少]({{ '/education/crypto/wiki/price-and-volume/' | relative_url }})。
- **會傳話不等於傳得準。**準不準要事後拿結果來對，見[校準]({{ '/education/crypto/wiki/calibration/' | relative_url }})。

## 自己查證

- 假設一把香菜的價錢翻倍，採買的錢一樣多，能買幾把？原來的一半。光看這筆帳，你還能分辨是產地淹水，還是餐館加單嗎？
- 想看價格實際上多快反應消息，[開票夜的價格什麼時候轉向]({{ '/education/crypto/wiki/election-night-prices/' | relative_url }})整理了一個開票後回顧的案例。
- （進階）打開出處裡的原文，在第五節搜尋 tin，讀「Assume that somewhere in the world」開頭的那一段，再往下找 telecommunications。全文不長，沒有數學式。
- （進階）讀 Wolfers 與 Zitzewitz 論文的摘要，看他們怎麼描述 Manski 的質疑，又保留了哪個但書。
