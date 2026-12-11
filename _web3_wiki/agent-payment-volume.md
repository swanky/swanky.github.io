---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-volume
title: 代理付了多少錢？先分清筆數、金額和誰在算
summary: 一次買球衣，可以先付三筆查詢費，最後只留一張訂單。讀 AI 付款的數字，先看算的是什麼，再看誰下單、樣本從哪裡來。
description: 官網說處理超過一億筆，分析公司篩過之後估計像代理的金額不到一成，兩個數字量的是不同的事。把四種常被引用的說法排在一起，對照購物節的訂單報告，學會讀懂筆數、金額與分母，並自己動手算一題。
aliases: [代理付款筆數, 交易量, 代理訂單, x402 交易額]
plain_title: 新聞說 AI 付了一億筆，怎麼知道有多少真的是助理買的？
needs: 會用手機計算機算百分比就能讀
prereq: []
takeaways:
  - 先看數字在算筆數還是金額
  - AI 推薦和 AI 下單要分開數
  - 估計占比，要看分母和篩選方法
category: agent-pay
order: 12
verified: 2026-12-10
permalink: /education/crypto/wiki/agent-payment-volume/
nav_active: education
related: [ai-agent, agent-payment-routes, agent-payment-timeline, x402]
deep:
  - title: 專欄：AI 代理付款實戰指南（數字要先問口徑）
    url: /technical/x402-agent-commerce-field-guide/#reality
    note: 四種數字的對照表，以及作者敢說與不敢說的結論。
sources:
  - name: TRM Labs〈Who's Actually Paying? Measuring AI Agent Payments Onchain〉（2026-09-09）
    url: https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain
    note: 2026-12-10 讀取，核對三條鏈、總量、三道篩選、寬嚴兩種測試與 0.6% 到 7.5% 的分母。
  - name: x402 官網〈Introducing x402 V2〉
    url: https://www.x402.org/writing/x402-v2-launch
    note: 2026-12-10 讀取，核對「幾個月內處理超過 1 億筆付款」是官方自述，沒有說明算法。
  - name: Chainalysis〈North America Crypto Adoption 2026〉（2026-10-14）
    url: https://www.chainalysis.com/blog/north-america-crypto-adoption-2026/
    note: 2026-12-10 讀取，核對 Base 上累計超過 1.38 億筆，以及十六個月內 87% 以上付款的單筆金額區間。
  - name: CoinDesk 報導（2026-03-11，引用 Artemis 的分析）
    url: https://www.coindesk.com/markets/2026/03/11/coinbase-backed-ai-payments-protocol-wants-to-fix-micropayment-but-demand-is-just-not-there-yet
    note: 媒體報導，Artemis 的原始分析未取得。2026-12-10 以瀏覽器讀取，核對每日約 2.8 萬美元與約一半為人為活動。
  - name: Triple Whale〈The 2026 BFCM Report〉
    url: https://www.triplewhale.com/bfcm-2026
    note: 2026-12-10 以瀏覽器讀取，公開頁面可核對期間與總訂單數；推薦訂單與代理訂單兩個數字在需留信箱下載的報告全文，依 2026-12-10 的查核紀錄。
---
## 白話說

助理替你查三家店的庫存，每查一家付一次錢，最後是你自己刷卡買球衣。該算三筆，還是一筆？查詢費有三筆，商店只收到一張球衣訂單。問「助理自己買了幾件球衣」，這張還得排除，因為按下購買的是你。

[x402]({{ '/education/crypto/wiki/x402/' | relative_url }}) 是一套讓程式按次付費的規則。官網說，上線幾個月已處理超過一億筆付款，沒有說明算法。付款的不一定是能自己決定下一步的 [AI 代理]({{ '/education/crypto/wiki/ai-agent/' | relative_url }})：固定時間自動執行的程式也會留下一模一樣的紀錄，單看一筆轉帳分不出兩者。

分析公司 [TRM Labs]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 看的是[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})（許多電腦一起核對的帳本）上的付款紀錄。它先篩過資料，再估計剩下的金額裡有多少看起來像助理付的，結果不到一成。

兩個數字都沒有錯，它們量的是不同的東西。所以看到這類數字，先問三件事：單位是筆數還是金額；涵蓋哪段期間、哪些範圍；誰算的，又怎麼認出哪些是助理付的。

## 一個例子

想知道 AI 替人買了多少東西，可以改看商店的訂單。就算兩張訂單都跟 AI 有關，也要分清是誰按下購買。

整理商店訂單資料的 Triple Whale 統計 2026 年 11 月 27 至 30 日購物節，樣本共 35,114,181 筆。94,553 筆是消費者看了 AI 推薦後自己下單，另有 5,708 筆被辨認為助理下單。要算「助理下單占全部訂單的百分之幾」，計算機上該輸入的是後一個數字除以總筆數。

## 往深一層

同一個[協定]({{ '/education/crypto/wiki/protocol/' | relative_url }})，四種說法：

| 誰說的 | 數字 | 量的是什麼 |
|---|---|---|
| x402 官網 | 超過 1 億筆 | 官方自述的筆數，沒有說明算法 |
| TRM Labs | 約 5,270 萬美元、1.989 億筆 | 2025 年 5 月起，[Base、Solana]({{ '/education/crypto/wiki/public-chains/' | relative_url }})、Polygon 三條鏈上經已知付款服務[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})的交易 |
| Chainalysis | Base 上累計超過 1.38 億筆 | 筆數；另指出十六個月內 87% 以上的付款，單筆在 0.01 美分到 10 美分之間 |
| CoinDesk 引 Artemis | 每天約 2.8 萬美元 | 依媒體報導，2026 年 3 月當時的日交易額，約一半是人為活動 |

TRM 的估法分兩步。先篩掉三種流量：自己付給自己、一兩個付款人的大宗流量、買家不到十個的賣方，剩下約 2,562 萬美元。再用寬、嚴兩種測試找像代理的付款人：寬的只要求平均金額低於一美元而且金額有變化；嚴的還要求行為持續數月，並且登記過代理身分或付給不只一個賣方。結果是篩選後金額的 0.6% 到 7.5%。

## 容易誤會的地方

- 筆數多，代理未必多。排程程式（定時自動跑的程式）、壓力測試（刻意大量試跑）、自買自賣都會留下筆數。
- 0.6% 到 7.5% 的分母是篩選後的 2,562 萬美元，和官網的一億筆不是同一批數字。
- TRM 自己提醒，只重複買同一種服務的代理會被當成排程程式，這個範圍可能低估。
- 這些都是鏈上觀察，推不到[刷卡那條路線]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})。購物節的數字也只描述該平台四天的商家樣本。

## 自己查證

1. 動手算：5,708 ÷ 35,114,181，用計算機把結果換成百分比，約為 0.016%，也就是大約每六千一百多筆訂單才有一筆由代理下單。
2. 再算一題：5,270 萬美元 ÷ 1.989 億筆，平均每筆約 0.26 美元。這是用 TRM 的兩個數字自己除出來的。它比 Chainalysis 說的「多數單筆不到 10 美分」高，因為平均值會被少數金額較大的付款拉高，兩家涵蓋的範圍也不一樣。
3. （進階）打開 TRM 的文章搜尋 0.6%，讀它前面那一句，確認分母是哪個數字。
4. （進階）打開 Triple Whale 的報告頁，可以看到期間與總訂單數；代理訂單數要下載報告全文才看得到。
