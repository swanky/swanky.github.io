---
layout: wiki-entry
wiki: web3
wiki_id: win-probability-vs-vote-share
title: 勝率九成，為什麼得票可能只有五成多？
summary: 勝率問的是一個人有多大機會拿第一，得票率數的是有效票裡有多少投給他；領先不必多，只要夠穩，勝率就高。
description: 市場說九成四，開票只拿五成二，兩個數字都沒錯。用一場冰淇淋票選和一條鐘形曲線，分清勝率和得票率各自在數什麼，並附上可以自己動手算的算式與查證方法。
aliases: [勝選機率, 得票率, Win probability, Vote share]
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

2026 年台南市長選舉投票日早上，預測市場給最被看好的人大約 94% 的價格。開完票，這個人的得票率是 52.49%。兩個數字差了四十幾，卻沒有哪一個算錯。

勝率回答「他有多大機會拿第一名」，得票率回答「有效票裡有多少投給他」。民調估的多半是後者，[預測市場的價格]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})對應的是前者。兩個數字的單位不同，不能相減。題目如果只問誰贏，贏一票和贏一萬票，對這道題是同一個答案。

台南那個價格取自 Polymarket 公開歷史價格，由 AI 工具整理，尚未用官方資料逐筆核對；得票率依中選會開票資料（見[專欄的對照]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#poll)）。

## 一個例子

假設社區要票選園遊會的冰淇淋口味，只能選花生或芋頭。你依照鄰居的口味，推演出十種同樣可能的開票結果，花生在其中九種小勝，剩下一種由芋頭勝出。照這個假設，花生有九成勝算。到了週末，一百張有效票裡有五十二張選花生。花生拿下第一名，得票率是 52%。前一個數字數的是「可能的結果」，後一個數字數的是「選票」。

## 往深一層

把「最後領先幾個百分點」當成一個還沒揭曉的數字。假設選前估計領先 6 個百分點，這個估計的不確定幅度是 4 個百分點（統計上叫標準差，standard deviation），誤差呈鐘形的常態分布。勝率就是「領先大於零」的機率：6 除以 4 得到 1.5，查標準常態分布的累積機率，約 93%。同樣領先 6 個百分點，標準差放大到 12，勝率只剩約 69%。這組數字是示意，不代表任何縣市的實際估計。

所以一個價格裡混著兩件事：領先多少，以及這個領先有多穩。只看價格，拆不開兩者各占多少。

有的市場乾脆把兩種題目分開。美國愛荷華大學的愛荷華電子市場（Iowa Electronic Markets）替同一場總統選舉開兩種合約：「贏家全拿」合約在指定的人贏得普選票時付 1 美元，價格讀成勝率；「得票率」合約按得票比例付錢，價格讀成預期得票率。校方 2016 年 9 月的報導裡，同一位候選人在前者是 67 美分，在後者是 57 美分。

## 容易誤會的地方

- 看到「市場很看好他」，填不出他會領先幾票。
- 九成勝率的事沒發生，不代表九成算錯。要判斷這種把握可不可靠，得把很多次相近的預測放在一起做[校準檢查]({{ '/education/crypto/wiki/calibration/' | relative_url }})。
- 拿民調和市場比誰準之前，要先把民調換算成勝率，再取同一個時間點。[開票夜的價格]({{ '/education/crypto/wiki/election-night-prices/' | relative_url }})變動很快，時間差一點，數字就不同。

## 自己查證

- 動手算：在試算表輸入 `=NORM.S.DIST(6/4,TRUE)`，會得到 0.933。把 4 改成 12，得到 0.691。
- 讀愛荷華大學那篇報導，找「Winner Take All」和「Vote Share」兩種合約的說明，看同一天的兩個價格。
- 到中選會計票資訊查詢網站下載各投票所結果，自己加總台南第一名的得票率，應該得到 52.49%。

## 在台灣

用網路拿選舉結果賭財物會觸法，這些價格只適合事後拿來對照與研究，界線見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
