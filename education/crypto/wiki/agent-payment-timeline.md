---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-timeline
title: 從公布規格到完成交易，代理付款走到哪了？
summary: 讀代理付款的公告先分清三件事：是發表規格、完成一筆，還是開放使用；開放給誰；數字是家數還是交易量。
description: 新聞寫「完成台灣第一筆代理付款」，不等於現在人人能用。把 2025 年 4 月到 2026 年 11 月的十三則公告排上時間軸，逐則標出它是發表、首筆、開放、改做法還是治理換手，再看 2027 年各家公開的下一步。
aliases: [代理付款時間軸, 代理商務, 代理付款現況]
category: agent-pay
order: 14
verified: 2026-12-10
permalink: /education/crypto/wiki/agent-payment-timeline/
nav_active: education
related: [agent-payment-routes, agent-payment-layers, mpp, agent-payment-volume, x402]
deep:
  - title: 專欄：AI 代理付款實戰指南（一年半的時間軸）
    url: /technical/x402-agent-commerce-field-guide/#timeline
    note: 三條軌道的完整時間軸，另含穩定幣法規與事故。
  - title: 專欄：AI 代理付款實戰指南（退了一步又換個方式回來）
    url: /technical/x402-agent-commerce-field-guide/#reality
    note: 對話內結帳從推出、調整到改用逐筆核准的來回。
figure:
  src: /assets/img/diagrams/web3-wiki/payment-timeline.svg
  width: 848
  height: 356
  src_m: /assets/img/diagrams/web3-wiki/payment-timeline-m.svg
  width_m: 400
  height_m: 640
  alt: 標題「AI 助理付款走到哪一步了？」，分成已發表與公開規劃兩段。已發表：2025 年 4 月 29 日，萬事達卡發表 Agent Pay，讓 AI 助理代為刷卡；2026 年 3 月 18 日，Stripe 與 Tempo 發表 MPP，訂出 AI 助理付款的共通做法。公開規劃：Google 從 2027 年起，讓加拿大商家從既有後台直接開通結帳功能；Visa 的亞太第二階段轉向商店收款這一端，與收單機構、支付服務商合作。
  caption: 圖上只挑四則，把已經發表的方案和各家公開的下一步分開；完整的十三則見內文的表。
sources:
  - name: 萬事達卡〈Mastercard Unveils Agent Pay〉（2025-04-29）
    url: https://investor.mastercard.com/investor-news/investor-news-details/2025/Mastercard-Unveils-Agent-Pay-Pioneering-Agentic-Payments-Technology-to-Power-Commerce-in-the-Age-of-AI/default.aspx
    note: 2026-12-10 讀取，核對發表日期與 Agentic Tokens。
  - name: x402 官網〈Introducing x402 V2〉
    url: https://www.x402.org/writing/x402-v2-launch
    note: 2026-12-10 讀取，原文回顧首版於 2025 年 5 月上線，只查得月份。
  - name: Google Cloud〈Agent Payments Protocol (AP2)〉發表文（2025-09-17）
    url: https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol
    note: 2026-12-10 讀取，核對發表日期與以簽章授權憑證記錄使用者指示。
  - name: OpenAI〈Buy it in ChatGPT〉（2025-09-29）
    url: https://openai.com/index/buy-it-in-chatgpt/
    note: 2026-12-10 讀取，核對站內結帳當時只支援單件購買，同時公開代理商務協定。
  - name: Visa〈Trusted Agent Protocol〉新聞稿（2025-10-14）
    url: https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-unveils-trusted-agent-protocol-for-ai-commerce.html
    note: 2026-12-10 讀取，核對發表日期與協助商家辨識代理的用途。
  - name: Stripe〈Introducing the Machine Payments Protocol〉（2026-03-18）
    url: https://stripe.com/blog/machine-payments-protocol
    note: 2026-12-10 讀取，核對由 Tempo 與 Stripe 共同撰寫。
  - name: OpenAI〈Powering Product Discovery in ChatGPT〉（2026-03-24）
    url: https://openai.com/index/powering-product-discovery-in-chatgpt/
    note: 2026-12-10 讀取，核對初版站內結帳彈性不足、改讓商家使用自己的結帳流程。
  - name: 萬事達卡台灣新聞稿：攜手星展銀行（台灣）完成第一筆代理式 AI 支付交易（2026-03-26）
    url: https://www.mastercard.com/news/ap/zh-tw/新聞中心/新聞稿/zh-tw/2026/mar/萬事達卡攜手星展銀行-台灣-完成第一筆代理式ai支付交易/
    note: 2026-12-10 以瀏覽器讀取，核對「完成第一筆經身分驗證的代理式 AI 交易」與機場接送情境。
  - name: Google〈We're donating Agent Payments Protocol to the FIDO Alliance〉（2026-04-28）
    url: https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/
    note: 2026-12-10 讀取，核對捐贈對象與日期。
  - name: Linux 基金會：x402 基金會正式運作公告（2026-07-14）
    url: https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications
    note: 2026-12-10 讀取，核對 Coinbase 完成捐出協定、基金會開始正式治理。
  - name: OpenAI〈Introducing ChatGPT Wallet〉（2026-11-13）
    url: https://openai.com/index/introducing-chatgpt-wallet/
    note: 2026-12-10 讀取，核對起初開放給美國 Pro 訂戶與逐筆核准。
  - name: Google〈Put Gemini to work for you〉（2026-11-17）
    url: https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/
    note: 2026-12-10 讀取，核對 Gemini 以 AP2 替使用者完成購買。
  - name: Visa〈Visa Expands Agentic Ready〉（2026-11-17）
    url: https://investor.visa.com/news/news-details/2026/Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx
    note: 2026-12-10 讀取，核對 140、175、45 三個數字都是參與家數與市場數。
  - name: 亞馬遜雲端服務〈AWS Marketplace now supports agentic payments with AgentCore〉（2026-11-19）
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/
    note: 2026-12-10 讀取，核對按次以美元計價、列入既有帳單、可先設支出上限與核可賣家。
  - name: Google 加拿大：代理購物體驗公告（2026-11-04）
    url: https://blog.google/intl/en-ca/products/explore-get-answers/a-new-way-to-shop-introducing-a-more-intuitive-agentic-shopping-experience-for-consumers-and-retailers-in-canada/
    note: 2026-12-10 讀取，原文寫「明年起」在商家後台提供簡化串接，依公告日期即 2027 年。
  - name: Visa 台灣新聞稿：Agentic Ready 第二階段（2026-11-18）
    url: https://www.visa.com.tw/about-visa/newsroom/press-releases/nr-tw-261118.html
    note: 2026-12-10 讀取，核對聚焦商店受理端、逾 50 家夥伴與台灣三家業者。
---
## 白話說

新聞標題寫「AI 代理完成台灣第一筆付款」，很容易讀成「現在大家都能用了」。新聞稿的用詞其實是「完成第一筆」。

代理付款這一年半的公告很多，讀的時候先分清三件事。第一，這則是發表規格、完成一筆，還是開放使用。第二，開放給誰。第三，文中的數字是參與家數還是交易量。照這個讀法，主線大致是：2025 年 4 月萬事達卡發表 Agent Pay，讓代理代你刷卡；同年 5 月 x402 上線，讓程式按次付費；2026 年 3 月 Stripe 與 Tempo 發表[機器付款協定 MPP]({{ '/education/crypto/wiki/mpp/' | relative_url }})，卡片和穩定幣都收。這[兩條路線]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})同時在跑。

## 一個例子

假設你替公司查資料，想知道助理能不能把一次查詢費列進公司帳單。亞馬遜雲端服務在 2026 年 11 月 19 日宣布，企業可以讓代理在它的市集按次購買特定服務，以美元計價，費用列入原有帳單，公司能先設支出上限和核可的賣家。讀到這裡先別下結論，還要核對兩件事：你要買的服務有沒有上架，你們公司有沒有啟用這項功能。

## 往深一層

| 日期 | 誰 | 公告內容 | 屬於哪一種 |
|---|---|---|---|
| 2025-04-29 | 萬事達卡 | Agent Pay | 發表方案 |
| 2025-05 | x402 | 首版上線 | 規格上線 |
| 2025-09-17 | Google | AP2，用簽章憑證記錄使用者的指示 | 發表規格 |
| 2025-09-29 | OpenAI、Stripe | 對話內結帳與代理商務協定 | 美國開放，限單件 |
| 2025-10-14 | Visa | Trusted Agent Protocol，協助商家辨識代理 | 發表規格 |
| 2026-03-18 | Stripe、Tempo | MPP | 發表規格 |
| 2026-03-24 | OpenAI | 改讓商家用自己的結帳流程 | 調整做法 |
| 2026-03-26 | 萬事達卡、星展（台灣） | 機場接送的預訂與付款 | 完成一筆 |
| 2026-04-28 | Google | AP2 捐給 FIDO 聯盟 | 治理換手 |
| 2026-07-14 | Linux 基金會 | x402 基金會正式運作 | 治理換手 |
| 2026-11-13 | OpenAI | ChatGPT Wallet，逐筆核准 | 開放美國 Pro 訂戶 |
| 2026-11-17 | Google | Gemini 用 AP2 替使用者購買 | 產品上線 |
| 2026-11-19 | 亞馬遜雲端服務 | 市集支援 x402 按次付費 | 開放特定服務 |

公開的下一步有兩則。Google 在 2026 年 11 月 4 日的加拿大公告寫，隔年起讓商家從既有的商家後台直接開通結帳。Visa 在 11 月 18 日宣布，亞太區計畫第二階段轉向商店收款這一端，與收單機構、支付服務商合作。

## 容易誤會的地方

- 發表了，不代表會照原樣走下去。OpenAI 在 2025 年 9 月推出對話內結帳，2026 年 3 月說明初版彈性不足，改讓商家用自己的結帳流程，同年 11 月再以逐筆核准的 Wallet 回來。
- 家數和交易量是兩回事。Visa 在 2026 年 11 月 17 日公布的「逾 140 個參與者、175 家以上發卡機構、45 個市場」都是參與規模；真實的使用量要另外看[交易量怎麼讀]({{ '/education/crypto/wiki/agent-payment-volume/' | relative_url }})。
- 規則交給中立組織，意思是維護的人換了，不等於商家都已經接上。

## 自己查證

1. 打開萬事達卡台灣的新聞稿，找「第一筆」三個字，看它描述的是一趟交易，還是一項已經開放的服務。
2. 把 OpenAI 2025 年 9 月 29 日與 2026 年 3 月 24 日兩篇公告對著讀，看同一項功能半年內怎麼改口。
3. 打開 Visa 2026 年 11 月 17 日的新聞稿，找 140、175、45，確認它們的單位。

## 在台灣

2026 年 3 月 26 日，萬事達卡與星展銀行（台灣）宣布，在 Agent Pay 的框架下完成台灣第一筆經身分驗證的代理式交易：代理協助消費者完成一趟機場接送的預訂與支付。Visa 同年 11 月 18 日的台灣新聞稿則點名喬睿科技、應援科技與 SHOPLINE 參與第二階段。兩則都還不是「你的卡現在就能用」，適用條件要等銀行與商家公布。
