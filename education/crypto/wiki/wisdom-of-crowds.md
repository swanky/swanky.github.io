---
layout: wiki-entry
wiki: web3
wiki_id: wisdom-of-crowds
title: 群眾智慧怎麼來？從一場猜牛重比賽說起
summary: 各自判斷時有人高估、有人低估，合起來可能很接近答案，一旦大家先聽了別人的答案，人多也幫不上忙。
description: 一百多年前，787 張估重單的正中間那張只比牛的實重多 11 磅。從後人重查手稿的結果，看懂中位數與平均數怎麼算、誤差何時會互相抵銷，以及為什麼先看到別人的答案會讓群體變得更有把握卻沒有更準。
aliases: [群眾智慧, Wisdom of Crowds, 高爾頓, Francis Galton, Vox Populi]
category: prediction
order: 3
verified: 2026-12-10
permalink: /education/crypto/wiki/wisdom-of-crowds/
nav_active: education
related: [price-as-information, prediction-market, calibration, hit-rate-scorecard]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#what
    note: 專欄接著說明，如何從市集裡各寫一張估重單，轉到用市場價格整理判斷。
illus:
  src: /assets/img/web3-wiki/wisdom-of-crowds.webp
  alt: "AI 生成插畫：夜市廣場上一頭牛站在大磅秤上，滿天發光的小紙籤匯聚成一個亮點；實習生史旺姬伸手投出一張紙籤，戴白色笑臉大帽的老師彎身指著磅秤的指針。"
sources:
  - name: Wallis〈Revisiting Francis Galton’s Forecasting Competition〉（2014）
    url: https://arxiv.org/html/1410.3989
    note: 2026-12-10 讀取全文。第 1 節載 787 張有效單與每張 6 便士，第 2 節載更正後的中位數、實重與四分位數，第 3 節載平均數
  - name: Lorenz、Rauhut、Schweitzer、Helbing〈How Social Influence Can Undermine the Wisdom of Crowd Effect〉（PNAS，2011）
    url: https://www.sg.ethz.ch/publications/2011/lorenz2011how-social-influence/
    note: 2026-12-10 讀取摘要，核對 144 位受試者與三種效應的定義
---

## 白話說

一頭牛，787 張估重單，沒有任何一個人知道正確答案。把單子從輕排到重，正中間那張和實際重量只差 11 磅，不到 1%。

這就是「群眾智慧」想說的事。一群人估同一個數字時，有人往高處猜，有人往低處猜。如果每個人各自掌握一些線索，猜錯的方向又不一樣，把答案合起來，誤差有機會互相抵銷。它能不能發揮作用，要看兩件事：每個人是不是自己猜的，答案又是用什麼方法合起來的。

## 一個例子

英國一場牲畜市集辦了猜重比賽：一頭牛宰殺、整理之後有多重？參賽者有屠夫、農夫，也有湊熱鬧的人，每張估重單要花 6 便士買，猜得最準的有獎。

統計學家高爾頓（Francis Galton）借來這批單子，剔掉 13 張填錯或看不清的，剩下 787 張，在一九〇七年發表結果。排在第 394 張的恰好是正中間，寫的是 1,208 磅，這個數叫「中位數」。牛的實重是 1,197 磅。

## 往深一層

這兩個數字是後人更正過的。統計學家瓦利斯（Kenneth Wallis）在二〇一四年重查高爾頓的手稿和主辦人的信，發現當年刊出的 1,207 與 1,198 都印錯了。更正之後差距從 9 磅變成 11 磅，結論不變。

手稿裡還有三個細節：

- **中間一半的人猜得很集中。**第 197 張寫 1,162 磅，第 591 張寫 1,236 磅，也就是有一半的單子落在這 74 磅之間。
- **往低處猜的人散得比較開。**中位數到下四分位差 46 磅，到上四分位只差 28 磅，分布並不對稱。
- **平均數更準。**有讀者投書《自然》期刊，主張該看平均數，高爾頓回覆時算了出來：1,197 磅，和更正後的實重一模一樣。

群眾智慧有前提。蘇黎世聯邦理工學院的團隊找了 144 位受試者做估計題，讓他們看過別人的答案後重新作答，另一組則看不到。結果看得到的人答案彼此靠攏，整體誤差卻沒有改善，受試者反而更有信心。作者把前者稱為社會影響效應（social influence effect），後者稱為信心效應（confidence effect）。

## 容易誤會的地方

- 一場比賽不能證明群眾一定比專家準。它只說明這一次合起來猜得準，準不準要拿更多資料來驗，做法見[命中率與成績單]({{ '/education/crypto/wiki/hit-rate-scorecard/' | relative_url }})。
- [預測市場]({{ '/education/crypto/wiki/prediction-market/' | relative_url }})也在匯集很多人的判斷，但它靠的是[價格傳遞消息]({{ '/education/crypto/wiki/price-as-information/' | relative_url }})，沒有把每個人的答案排好取中間值。交易的人隨時看得到價格，並不符合「各自獨立猜」的條件，跟著別人走的風險同樣存在。

## 自己查證

- 打開出處裡瓦利斯的全文，第 2 節找 the 394th in the ranked list, which is 1208 pounds，第 3 節找 the mean estimate has zero error。
- 動手算：11 ÷ 1,197 是多少？答案約 0.92%。換成當年印錯的數字，9 ÷ 1,198 約 0.75%。
- 自己辦一次：請九位朋友各自寫下一罐糖果有幾顆，不准討論。把九個數字排好取第五個，再和實際顆數比，然後看看有幾個人贏過這個中位數。
