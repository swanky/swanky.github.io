---
layout: wiki-entry
wiki: web3
wiki_id: hit-rate-scorecard
title: 22 題中 19 題，算準嗎？命中率怎麼算
summary: 命中率只數「最看好的人是不是開票第一名」；規則要在對答案之前寫死，而且它看不出每一題的把握有多大。
description: 以台灣二十二個縣市長選舉為例，說明命中率怎麼算：先定範圍與取價時間，再對照中選會開票結果。也說明平均八成三的把握本來該錯幾題，以及這張成績單看不出什麼。
aliases: [命中率, 預測成績單, Hit rate]
plain_title: 22 個縣市長猜中 19 個，這樣算準嗎？
needs: 會看百分比就能讀
prereq:
takeaways:
  - 一個縣市算一題，何時記答案要先定好
  - 看好的人拿第一，這一題才算猜中
  - 猜中幾題，看不出原先有幾成把握
category: prediction
order: 9
verified: 2026-12-19
permalink: /education/crypto/wiki/hit-rate-scorecard/
nav_active: education
related: [win-probability-vs-vote-share, brier-score, calibration, election-night-prices, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#scorecard
    note: 列出對答案的五條規則、各縣市的取價時間與開票名次。
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#misses
    note: 把沒猜中的縣市放回當地的票數差距來看。
sources:
  - name: 中選會 12 月 4 日當選人公告
    url: https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf
    note: 2026-12-19 查核。第 1、2 頁的 22 位縣市長都和專欄記下的開票第一名一致。
  - name: 中選會 12 月 18 日重行審定結果
    url: https://web.cec.gov.tw/central/article/66717
    note: 2026-12-19 查核。第一、二節列出雲林和花蓮兩地法院重新計票後的各候選人票數。
  - name: 中央選舉委員會，115 年選舉計票資訊查詢網站
    url: https://vote.cec.gov.tw/
    note: 2026-12-10 讀取。網站提供地方公職人員選舉的計票資料與各投票所結果下載。
  - name: 全國法規資料庫，《公職人員選舉罷免法》第 69 條
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=69
    note: 2026-12-10 讀取。核對了重新計票的門檻（有效票數千分之三以內）、聲請期限（投票日後七日內）與法院完成期限（二十日內）。
---
## 白話說

假設開票前，你在每個縣市各圈一位最可能當選的人。開票後一張張對：圈的人拿第一名，就得一分。猜中幾題除以全部題數，就是命中率。人口多的縣市也只算一題，猜到第二名沒有分數。

如果名單旁還寫了每個人有幾成機會當選呢？平均把握約 83%，就留了約 17% 猜錯的可能，大約每六題錯一題。台灣有 22 個縣市，一個縣市算一題，拿 22 題乘以 17%，預期會錯三、四題。

## 一個例子

2026 年台灣縣市長選舉的[二十二縣市成績單]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#scorecard)，用的是國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 的公開價格。平台上的人用錢表達誰會贏。每一份寫著「會當選」的憑證，猜中才值一美元。所以讀歷史價格時，當時願付一美元的幾成，就粗略讀成幾成勝算。詳見[「會」和「不會」各值多少]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})。

專欄取投票日（11 月 28 日）台北時間早上八點或稍早最後一筆價格，各圈出價格最高的人。對照中央選舉委員會（中選會）12 月 4 日公告的名單，19 人當選。雲林、台中、新北三題沒中，命中率是 19 ÷ 22，約 86.4%。

**法院重數選票，成績要不要改？** 根據[中選會 12 月 18 日公布的結果](https://web.cec.gov.tw/central/article/66717)，雲林前兩名從相差 173 票縮到 150 票，花蓮從 357 票縮到 238 票。兩縣都沒換人當選，雲林仍算錯、花蓮仍算對。命中數還是 19。

此次核對了當選名單和重計票數。價格由人工智慧（AI）工具整理，[尚未用平台資料逐筆核對]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#limits)。

## 往深一層

成績單可不可信，要看規則是不是在對答案之前就寫死。專欄用了五條：22 個縣市全部算，不挑題；一個縣市只算一題，取當時價格最高的人；取價時間固定在投票所剛開門的時刻，開票後的價格不算預測；答案用中選會的開票結果；同一場選舉不重複計分，也不拿「哪一方席次最多」這類連動的題目湊數。

同一份資料還有幾個讀法，以下數字都受同一條價格限制：

- **預期命中數**：把 22 題的價格寫成小數再加起來是 18.2。例如一題有八成機會猜中，就把 0.8 題算進預期命中數。22 題逐一這樣加，預期會中 18 題左右。
- **錯在哪裡**：價格九成以上的 9 個縣市全中。得票率差距不到 4 個百分點的只有雲林、花蓮、台中、新北、基隆五個縣市，其中三個沒中，其餘 17 個全中。
- **換個時間**：專欄列了七個取價時間，從投票前兩週到截止前十分鐘都是 19 題，投票前 30 天是 20 題。只有早上八點那一列重算過，其餘沿用整理資料。
- **何時可以請法院重數？** 依《公職人員選舉罷免法》第 69 條，縣市長選舉前兩名差距在有效票數千分之三以內，次高票的人可以在投票日後七日內向法院聲請重新計票。要看成績為什麼沒變，可以[對照兩縣重計後的票數與排名]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#recount-detail)。

## 容易誤會的地方

- 錯三題不等於失準。說八成的事，仍有兩成機會不發生。
- 命中率分不出把握的大小。兩個人交出同一份名單，一個每題都說十成，另一個把幾題標上「很接近」，命中率一模一樣。要分出高下，得留下每題的[勝選機率]({{ '/education/crypto/wiki/win-probability-vs-vote-share/' | relative_url }})，再算[布萊爾分數]({{ '/education/crypto/wiki/brier-score/' | relative_url }})。
- 22 題是同一天的選舉，會受同一股氣氛影響，不能當成 22 次獨立的測驗。

## 自己查證

- 動手算：五題的機率分別是 0.9、0.8、0.8、0.7、0.6，預期會中幾題？全部加起來，答案是 3.8 題。
- 到中選會計票資訊查詢網站下載各投票所結果，自己加總任一縣市前兩名的票數差距。
- （進階）到中選會 12 月 18 日的公告核對雲林。劉建國 178,338 票，張嘉郡 178,188 票。把兩人票數相減，再和開票當時的 173 票比較，差距縮小了幾票？

## 在台灣

這張成績單是開票完成後才整理的事後驗證。在台灣，預測市場是拿來看、拿來研究的，界線見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
