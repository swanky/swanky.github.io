---
layout: wiki-entry
wiki: web3
wiki_id: calibration
title: 校準：說有八成把握的事，真的有八成發生嗎？
summary: 校準把事前把握相近的預測放在一起，看它們最後成真的比例，是否接近當初報的機率。
description: 預報說降雨機率八成卻沒下雨，算不算報錯？從每天抄下的降雨預報認識校準：依機率分組、比較每組的平均機率與實際結果，並用一題機率練習說明小樣本為什麼下不了定論。
aliases: [機率校準, 可靠度, Calibration]
plain_title: 說有八成機會下雨，怎麼知道這個八成準不準？
needs: 會看氣象預報的百分比就能讀
prereq:
takeaways:
  - 要看很多次預報才能檢查八成準不準
  - 說八成和說五成的日子要分開數
  - 只有幾筆紀錄，差一天就差很多
starter: true
category: prediction
order: 11
verified: 2026-12-10
permalink: /education/crypto/wiki/calibration/
nav_active: education
related: [brier-score, hit-rate-scorecard, win-probability-vs-vote-share, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#brier
    note: 把 22 個縣市依價格分成三組，對照每組的平均價格與實際命中。
sources:
  - name: 歐洲中期天氣預報中心，機率預報如何驗證
    url: https://confluence.ecmwf.int/spaces/WLS/pages/394992254/Verification
    note: 2026-12-10 讀取。核對了可靠度圖的讀法：預報機率與事件實際發生頻率相符時，點會貼近對角線。
  - name: "Dimitriadis、Gneiting 與 Jordan〈Evaluating probabilistic classifiers: Reliability diagrams and score decompositions revisited〉"
    url: https://arxiv.org/abs/2008.03033
    note: 2026-12-10 讀取摘要。核對了校準的定義、傳統分組畫法會隨分組決定而不穩定，以及作者提出的 CORP 做法。
---
## 白話說

你看了八成會下雨的預報，帶傘出門，一滴雨也沒等到。光憑今天，還說不準這份預報好不好。它原本就留了兩成給不下雨。

假如你翻到一百個同樣說「八成」的日子，其中八十天真的下雨，預報說的八成就和你數到的八成對上了。這樣檢查「報幾成，後來有幾成發生」，叫做校準（calibration）。想知道五成報得準不準，要另外數說五成的那一組。

## 一個例子

你可以從自己住的地方開始記。每天出門前抄下同一份預報，看它說當天下午有幾成機會下雨。晚上在旁邊補一格：下了，或沒下。

過一陣子，把報八成的日子圈起來。假如只圈到五天，四天下雨是八成，三天下雨就只剩六成。只差一天，比例就差了 20 個百分點。這時就說預報太有把握，還早了些。

## 往深一層

**怎麼畫。**把每組的平均預報機率放橫軸，實際發生的比例放縱軸，畫出來的圖叫可靠度圖（reliability diagram）。點落在對角線上，代表說幾成就發生幾成；落在對角線下方，代表報的機率高於實際發生的比例。

**分組是人為決定。**預測很少剛好都寫八成，只能訂範圍把相近的機率放一組。範圍怎麼切會影響圖的長相。有統計學者指出傳統的「分箱再數」畫法不穩定，另外提出一種不靠人工切組的做法，稱為 CORP。

**校準好不等於有用。**一個人如果每天都報當地長期的降雨比例，長期來看，報的比例可以很接近實際比例，卻分不出哪一天該帶傘。所以校準要和[布萊爾分數]({{ '/education/crypto/wiki/brier-score/' | relative_url }})一起看。

**實例只能說到哪裡。**台灣 22 縣市的[專欄驗算]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#brier)把題目依價格分三組：九成以上 9 題，平均 94%，9 題全中；七成到未滿九成 9 題，平均 81%，中 7 題；未滿七成 4 題，平均 61%，中 3 題。每組只有個位數的題目，多錯或少錯一題，比例就差十幾二十個百分點，而且 22 題同一天舉行，彼此不獨立。這張表只能說「這次沒有看到明顯偏離」，不能當成校準良好的證明。這裡把價格讀成市場估的勝選機率。價格取自國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 的公開歷史紀錄，由 AI 工具整理，尚未用官方資料逐筆核對（見[專欄的限制說明]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#limits)）；命中與否以中選會開票資料為準。

## 容易誤會的地方

- 一次沒中不算校準不良，一小組全中也不算校準良好。
- [命中率]({{ '/education/crypto/wiki/hit-rate-scorecard/' | relative_url }})只數猜中幾題，不管當初說幾成；校準正好要看那個「幾成」。
- 同一天的多道題常被同一件事牽動，會一起對、一起錯，不能當成很多次獨立的測驗。

## 自己查證

- 動手算：先算算五天中有四天下雨是幾成，再把其中一天改成沒下雨。兩個比例差多少？
- 連續一個月抄下氣象預報的降雨機率和當天有沒有下雨，月底分組數一數。
- （進階）假設一組有 9 題，各題互不影響，每題真的都有八成機會發生。9 題裡只中 7 題或更少的機率是 1 − 0.8⁹ − 9 × 0.8⁸ × 0.2，約 56%。在這個假設下，報八成而 9 題中 7 題很常見。
- （進階）讀歐洲中期天氣預報中心驗證說明裡的「Reliability Diagram」一節，以及上面那篇論文的摘要。

## 在台灣

選舉那張分組表是開票後的事後檢查。分組對答案的習慣可以用在任何預測上，不需要碰下注平台；法律界線見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
