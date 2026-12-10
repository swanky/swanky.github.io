---
layout: wiki-entry
wiki: web3
wiki_id: brier-score
title: 布萊爾分數怎麼算？越有把握卻猜錯，扣得越重
summary: 布萊爾分數把每次預測離結果有多遠算進成績，同樣猜錯，原先說得越肯定的人失分越多。
description: 兩個人都猜會下雨，一個說九成、一個說六成，放晴時誰該扣比較多？用野餐的例子示範布萊爾分數的算法，再說明三個定位點、為什麼照實報最划算，並附一題可以自己算的練習。
aliases: [布萊爾分數, Brier score, 機率評分]
category: prediction
order: 10
verified: 2026-12-10
permalink: /education/crypto/wiki/brier-score/
nav_active: education
related: [hit-rate-scorecard, calibration, win-probability-vs-vote-share, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#brier
    note: 用同一批縣市比較命中率、機率分數與分組結果，內有可以拉動的計分小工具。
figure:
  src: /assets/img/diagrams/web3-wiki/brier-penalty.svg
  width: 920
  height: 553
  src_m: /assets/img/diagrams/web3-wiki/brier-penalty-m.svg
  width_m: 400
  height_m: 661
  alt: Brier 分數怎麼算：越有把握卻猜錯，扣分越重。每題扣分等於預測機率減結果的平方，發生記 1，沒發生記 0。預測會發生的機率是 90％ 時，結果發生扣 0.01，沒發生扣 0.81。60％ 時，發生扣 0.16，沒發生扣 0.36。50％ 時，兩種結果都扣 0.25。各題扣分取平均，分數越低越好。
  caption: 報九成卻沒發生扣 0.81，報六成卻沒發生只扣 0.36。
sources:
  - name: Brier〈Verification of Forecasts Expressed in Terms of Probability〉，Monthly Weather Review 第 78 卷第 1 期（1950）
    url: https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml
    note: 2026-12-10 讀取，只核對書目。內文用的是今天通用的是非題寫法，沒有逐字對照論文內文。
  - name: Gneiting 與 Raftery〈Strictly Proper Scoring Rules, Prediction, and Estimation〉，Journal of the American Statistical Association 第 102 卷（2007）
    url: https://sites.stat.washington.edu/raftery/Research/PDF/Gneiting2007jasa.pdf
    note: 2026-12-10 讀取全文。核對了「嚴格適當評分規則」的定義，以及例一把二次式分數（即布萊爾分數）列為嚴格適當。
  - name: 歐洲中期天氣預報中心，機率預報如何驗證
    url: https://confluence.ecmwf.int/spaces/WLS/pages/394992254/Verification
    note: 2026-12-10 讀取。核對了布萊爾分數量的是預報機率與實際觀測的平方距離。
---
## 白話說

兩個人都猜「週末會下雨」，結果放晴。一個事前說九成，一個說六成。兩人都猜錯，該扣一樣多嗎？

布萊爾分數（Brier score）的回答是不該。它衡量你報的機率離實際結果有多遠，分數越低越好。遇到只有兩種答案的題目，把機率寫成 0 到 1 之間的小數，事後發生記 1，沒發生記 0。用機率減掉結果，差值再乘以自己，就是這一題的失分。所有題目的失分取平均，就是整份預測的分數。

## 一個例子

你和朋友週末要野餐，兩人都覺得會下雨。你估九成，朋友估六成。如果真的下雨，你失 0.01 分，朋友失 0.16 分，你說得準又說得肯定，分數比較好。換成一整天都沒下雨，你的失分是 0.9 乘以 0.9，等於 0.81 分；朋友是 0.6 乘以 0.6，等於 0.36 分。方向一樣錯，說九成的人多失了 0.45 分。

## 往深一層

**三個定位點。**每題都說對而且說十成，分數是 0。每題都說五成，不管結果如何都是 0.25。每題都說十成卻全錯，是 1。看到一個分數，先和 0.25 比：比 0.25 還差，代表不如每題都說五五波。

**照實報最划算。**這個算法是 1950 年氣象學家 Glenn Brier 提出來檢驗天氣預報的。統計學上它屬於「嚴格適當評分規則」（strictly proper scoring rule）：照自己真正相信的機率去報，長期平均分數最好；故意說得更有把握或更保守，平均都吃虧。

**要有基準才能比。**在台灣 22 縣市的[專欄驗算]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#brier)裡，市場逐題定價的分數是 0.110；對同一批人選每題一律說八成是 0.122；每題都說五成是 0.250。市場只比「一律八成」好一點，而且八成是看了結果才選的，這個基準占了便宜。沒中的三題就占了全部平方誤差的約 68%。價格取自 Polymarket 公開歷史價格，由 AI 工具整理，尚未用官方資料逐筆核對；結果以中選會開票資料為準。

**它和命中率量的東西不同。**同一份資料若改用投票前 30 天的價格，命中多一題（20／22），分數卻是 0.128，比較差。那一列沿用整理資料，沒有重算。

## 容易誤會的地方

- [命中率]({{ '/education/crypto/wiki/hit-rate-scorecard/' | relative_url }})相同的兩份預測，布萊爾分數可能差很多。
- 分數不能跨考卷比。要比較兩位預報員，得讓他們在同一時間對同一批題目交卷，否則有人可能只挑好猜的日子。
- 一個總分看不出毛病出在哪個把握區間。想知道「報九成的日子有多少天真的下雨」，要另做[校準檢查]({{ '/education/crypto/wiki/calibration/' | relative_url }})。

## 自己查證

- 動手算：三位預報員連續 100 天都說會下雨，其中 80 天真的下了。甲每天報 51%，乙每天報 99%，丙每天報 80%。每個人的分數是 0.8 ×（1 − 機率）² ＋ 0.2 × 機率²。答案依序是 0.244、0.196、0.160，丙最好。
- 專欄的計分小工具可以拉動機率，直接看「發生」和「沒發生」各扣幾分。
- 到美國氣象學會期刊網站的書目頁，核對這篇論文的作者、年份與刊名；再翻 Gneiting 與 Raftery 那篇論文的例一，看布萊爾分數被列為嚴格適當評分規則。

## 在台灣

上面的選舉數字是開票完成後才做的事後驗算。這套算分方法不需要下注就能用，拿來檢查自己的預測就夠了；法律界線見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
