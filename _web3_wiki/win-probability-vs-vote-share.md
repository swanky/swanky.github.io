---
layout: wiki-entry
wiki: web3
wiki_id: win-probability-vs-vote-share
title: 勝率九成，為什麼得票可能只有五成多？
kt: 勝率九成，｜為什麼得票｜可能只有五成多？
summary: 勝率問的是一個人有多大機會拿第一，得票率數的是有效票裡有多少投給他；領先不必多，只要夠穩，勝率就高。
description: 市場說九成四，開票只拿五成二，兩個數字都沒錯。用一場冰淇淋票選和一條鐘形曲線，分清勝率和得票率各自在數什麼，並附上可以自己動手算的算式與查證方法。
aliases: [勝選機率, 得票率, Win probability, Vote share]
plain_title: 有九成機會當選，是每十張選票能拿九張嗎？
needs: 會看百分比就能讀
prereq:
takeaways:
  - 勝率問的是拿第一的機會
  - 得票率數的是實際拿到的票
  - 小幅領先也可能很有把握
category: prediction
order: 8
verified: 2026-12-10
permalink: /education/crypto/wiki/win-probability-vs-vote-share/
nav_active: education
related: [yes-no-shares, hit-rate-scorecard, calibration, election-night-prices, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#poll
    note: 對照同一位候選人的勝選機率與實際得票比例，並畫出領先幅度的鐘形曲線。
sources:
  - name: 愛荷華大學〈Buying into the election〉（2016-09）
    url: https://now.uiowa.edu/news/2016/09/buying-election
    note: 2026-12-10 讀取。核對了校方對兩種合約的說明：贏家全拿合約的價格讀成勝率，得票率合約的價格讀成預期得票比例，以及同一位候選人 67 美分與 57 美分這組數字。
  - name: 中央選舉委員會，115 年選舉計票資訊查詢網站
    url: https://vote.cec.gov.tw/
    note: 2026-12-10 讀取。網站提供各投票所結果下載，得票率可自行加總。
---
## 白話說

看票選結果時，「我很有把握花生口味會贏」和「幾乎每個人都選花生」，是兩種不同的猜法。**勝率**問的是拿第一名的機會。**得票率**要數選票，看看所有算數的票裡，有多少投給了它。只問誰拿第一時，多一票和多一萬票，都算贏。

2026 年台南市長選舉投票日早上，[預測市場的價格]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})換算成「最被看好的人會當選」的機會，約為 94%。開票後，他拿到 52.49% 的有效票。一個數字在選前估誰會贏，另一個數字是實際得票比例。相減算不出預測錯了多少。民調問「你支持誰」，估的比較接近後者。

台南的價格取自[國外預測市場網站 Polymarket]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) 的公開歷史資料，由 AI 工具整理，尚未用官方資料逐筆核對。得票率依中央選舉委員會（中選會）開票資料，見[專欄的對照]({{ '/technical/taiwan-election-polymarket-scorecard/#poll' | relative_url }})。

## 一個例子

假設社區園遊會只能賣一種冰淇淋，大家投票選花生或芋頭。開票前，照鄰居的口味推想，有十種同樣可能的結果。花生在九種結果裡都小贏，芋頭只贏一種。照這個假設，你可以說「花生有九成勝算」。

週末開票，一百張有效票裡，五十二張選花生。現在可以說「花生得票率是 52%」。前面的九成要數十種可能結果，後面的五成多要數票箱裡的一百張票。

## 往深一層

假設選前估計領先 6 個百分點。想像紙上畫了一條線，中間標出 6，左邊標出 0。最後的領先幅度如果落在 0 的右邊，就贏了。猜得越穩，可能的落點越集中在 6 附近，落到 0 左邊的機會就越小。

要算出數字，先假設落點在中間最密、兩側漸少，畫出來像一口鐘。統計上叫「常態分布」。落點散得多開，用「標準差」（standard deviation）表示。標準差若是 4 個百分點，從 6 到 0 的距離就是 6 ÷ 4，也就是 1.5 個標準差。查標準常態分布表，落在 0 右邊的機會約 93%。同樣領先 6 個百分點，標準差若放大到 12，勝率便只剩約 69%。這組數字是示意，不代表任何縣市的實際估計。

所以一個價格裡混著兩件事：領先多少，以及這個領先有多穩。只看價格，拆不開兩者各占多少。

有的市場乾脆把兩種題目分開。美國愛荷華大學的愛荷華電子市場（Iowa Electronic Markets）替同一場總統選舉開兩種合約：「贏家全拿」合約在指定的人贏得普選票時付 1 美元，價格讀成勝率；「得票率」合約按得票比例付錢，價格讀成預期得票率。校方 2016 年 9 月的報導裡，同一位候選人在前者是 67 美分，在後者是 57 美分。

## 容易誤會的地方

- 看到「市場很看好他」，填不出他會領先幾票。
- 九成勝率的事沒發生，不代表九成算錯。要判斷這種把握可不可靠，得把很多次相近的預測放在一起做[校準檢查]({{ '/education/crypto/wiki/calibration/' | relative_url }})。
- 拿民調和市場比誰準之前，要先把民調換算成勝率，再取同一個時間點。[開票夜的價格]({{ '/education/crypto/wiki/election-night-prices/' | relative_url }})變動很快，時間差一點，數字就不同。

## 自己查證

- 先算冰淇淋的例子。花生贏了九種可能結果，九除以十是 90%。它拿了五十二張有效票，五十二除以一百是 52%。
- 到中選會計票資訊查詢網站下載各投票所結果，自己加總台南第一名的得票率，應該得到 52.49%。
- （進階）想重算鐘形曲線的面積，在試算表輸入 `=NORM.S.DIST(6/4,TRUE)`，可以算出領先幅度大於零的機率，約為 0.933。把 4 改成 12，得到 0.691。
- （進階）讀愛荷華大學那篇報導，找「Winner Take All」和「Vote Share」兩種合約的說明，看同一天的兩個價格。

## 在台灣

用網路拿選舉結果賭財物會觸法，這些價格只適合事後拿來對照與研究，界線見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
