---
layout: wiki-entry
wiki: web3
wiki_id: election-night-prices
title: 市場早就知道結果嗎？看開票夜的價格什麼時候轉向
kt: 市場早就知道結果嗎？｜看開票夜的價格｜什麼時候轉向
summary: 把價格走勢和開票時間對在一起看，就能分清哪些判斷在投票前就有，哪些是看到部分票數之後才改的。
description: 投票截止那一刻，三個後來沒猜中的縣市，價格都還在七成以上。以台灣與美國的開票夜為例，說明怎麼沿著時間讀價格走勢，分清選前預測、開票中的修正與事後的結果。
aliases: [開票夜, 價格走勢, 開票時間]
plain_title: 開票夜大家改看好另一個人，能算選前就猜中嗎？
needs: 會看時間和百分比就能讀
prereq: [prediction-platforms]
takeaways:
  - 圖上的線畫勝算，票數要另外看
  - 投票截止前後的價格回答不同問題
  - 每二十分鐘一筆，看不到中間的起伏
category: prediction
order: 12
verified: 2026-12-29
permalink: /education/crypto/wiki/election-night-prices/
nav_active: education
related: [hit-rate-scorecard, win-probability-vs-vote-share, price-and-volume, uma-optimistic-oracle, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#night
    note: 沿著開票夜的時間軸，逐格列出三個縣市每二十分鐘的價格。
sources:
  - name: 中選會 12 月 18 日重行審定結果
    url: https://web.cec.gov.tw/central/article/66717
    note: 2026-12-19 查核。依雲林與花蓮地院重新計票結果更正票數，兩縣當選人不變。
  - name: 公視：花蓮縣長選舉的選舉無效與當選無效之訴（2026-12-17）
    url: https://news.pts.org.tw/article/840422
    note: 媒體報導，2026-12-29 讀取。核對了提告日期、法院與兩項訴訟。
  - name: 中央選舉委員會，115 年選舉計票資訊查詢網站
    url: https://vote.cec.gov.tw/
    note: 2026-12-10 讀取。網站提供計票資料、各投票所結果下載與計票過程錄影。
  - name: Fortune：2024 年美國總統選舉開票夜，預測市場價格升到接近 100%（2024-11-06）
    url: https://fortune.com/2024/11/06/who-will-win-the-election-prediction-markets-donald-trump-surge-kamala-harris/
    note: 媒體報導，2026-12-10 讀取。核對了刊出時間（美東時間 11 月 6 日凌晨 1 點 01 分），以及價格從投票日清晨的 62% 升到當晚 98% 的敘述。
---
## 白話說

看開票時，你可能一邊看得票數，一邊聽人說「我看他有七成機會贏」。兩個數字可以同時變。國外的[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 讓人用錢表達誰會贏。在[猜中才值一美元的題目]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})裡，如果當時的價格是一美元的七成，走勢圖上就粗略讀成七成勝算。票箱裡有幾票，得另看開票紀錄。

讀走勢圖，先在投票截止的地方畫一條線。線左邊是大家還沒看到開票時的判斷。線右邊，票陸續開出來，市場上的人已經看得到部分票數，原先被看好的人也可能失去優勢。這時候價格轉向（被看好的人換了），說的是大家什麼時候改變判斷。要算選前猜中的比例（[命中率]({{ '/education/crypto/wiki/hit-rate-scorecard/' | relative_url }})），得用開票前就記下的價格。

## 一個例子

[2026 年台灣縣市長選舉的開票夜紀錄]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#night)裡，早上最被看好、後來卻沒拿第一的三個人，在下午四點投票截止時，價格都還在七成以上。

新北和台中原先被看好的人，截止時勝算都約七成。新北到 16:20 那一筆，對手的價格超過了他。台中則是 16:40 那一筆。截止後一小時內，這兩位原本領先的人，價格都跌到一成以下。

雲林在截止時約八成六，當晚大起大落，晚上七點四十分到十點之間三度穿過五成，十點四十分才跌到接近零。回頭看開票結果，前兩名只差 173 票。

**開票夜之後，兩地法院重新計票。** [中央選舉委員會（中選會）12 月 18 日公布的結果](https://web.cec.gov.tw/central/article/66717)顯示，雲林的票差縮小到 150 票，花蓮從 357 票縮小到 238 票。當選人都是原先的開票第一名。依公視報導，花蓮得票第二的候選人 12 月 17 日向花蓮地方法院提告，請法院判這次選舉無效，也請法院判當選人的當選無效；到 12 月 29 日還沒查到判決。讀當晚的走勢，仍要對照那時已經開出的票數，不能把幾週後才知道的結果算進去。

平台價格由人工智慧（AI）工具整理，[尚未用平台資料逐筆核對]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#limits)。這次查核的是選舉結果，平台最終怎麼結案仍未查證。

## 往深一層

**「轉向」要先下定義。**專欄的定義是「對手的價格第一次超過原本最被看好的人」。換一個定義，例如跌破五成，時間就可能不同。

**取樣間隔決定看得到多細。**這份紀錄每 20 分鐘取一筆，兩筆之間的起伏看不到，連線也無法指出第一個改變看法的人是幾點幾分得到消息。每個時間點只有一個數字，分不出它是成交價還是買方願付的最高價和賣方願收的最低價取平均，原因見[畫面上的價格與交易量]({{ '/education/crypto/wiki/price-and-volume/' | relative_url }})。

**猜中的題目也會震盪。** 花蓮這題猜中了。市場最看好的人在下午五點二十分一度掉到約 38%，晚上九點四十分才回到九成以上。成績單上的一個勾，中間有過這一段。

**價格轉向不等於題目結案。**結案要另外走[提案與異議的程序]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})。

**美國的例子。**依《Fortune》報導，2024 年美國總統選舉投票日清晨，後來勝選一方的價格是 62%，當晚升到 98%。同樣是票開出來之後才動的。清晨的 62% 本來就表示另一個結果還有將近四成機會。

## 容易誤會的地方

- 價格跑得比媒體宣布快，不代表事前就知道。它是跟著開票資訊修正，只是修得很快。
- 線往下掉，開出的票不會被扣回。縱軸畫的是[勝選機率]({{ '/education/crypto/wiki/win-probability-vs-vote-share/' | relative_url }})，不是票數。
- 把晚上才出現的價格算進「選前預測」，成績會好看得不真實。

## 自己查證

- 打開專欄的開票夜表格，逐格讀三個縣市在 16:00 到 17:00 的四筆價格，自己找出轉向落在哪一格。
- 到中選會計票資訊查詢網站看各投票所結果與計票過程錄影，對照選票是幾點開始陸續開出的。
- （進階）讀《Fortune》那篇報導，確認刊出時間與 62%、98% 兩個數字。

## 在台灣

這些走勢是開票完成後才整理的公開紀錄，用途是研究價格怎麼跟著資訊變動。在台灣不能拿選舉結果下注，見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
