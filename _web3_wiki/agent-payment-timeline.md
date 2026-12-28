---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-timeline
title: 從公布規格到完成交易，代理付款走到哪了？
summary: 完成第一筆，能證明有人用這個方法付過款。你能不能用，要另查開放地區、帳戶和商店；公告上的參與家數也要和交易筆數分開看。
description: 新聞寫「完成台灣第一筆代理付款」，不等於現在人人能用。把 2025 年 4 月到 2026 年 12 月的十六則公告排上時間軸，逐則標出它是發表、試做、首筆、開放、改做法還是治理換手，再看 2027 年各家公開的下一步。
aliases: [代理付款時間軸, 代理商務, 代理付款現況]
plain_title: 新聞說 AI 在台灣付了第一筆，我現在也能用嗎？
needs: 不用任何基礎
prereq: []
takeaways:
  - 先分清公布規則、完成首筆和開放使用
  - 再看開放給哪些人、哪些商店
  - 參與的公司家數不能當成付款筆數
category: agent-pay
order: 14
verified: 2026-12-29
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
  caption: 圖上只挑四則，把已經發表的方案和各家公開的下一步分開；完整的十六則見內文的表。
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
  - name: 亞馬遜雲端服務〈AgentCore payments introduces agentic commerce capabilities〉（2026-11-29）
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-payments-agentic-e-commerce/
    note: 2026-12-29 讀取，核對扣款前要買家核准品項與總額、可接 Stripe、PayPal 與 Amazon Pay，以及美國三處、歐洲兩處的提供區域。
  - name: 萬事達卡與泰國 Krungthai 銀行新聞稿（2026-12-01）
    url: https://mastercardcontentexchange.com/news/ap/en/newsroom/press-releases/en/2026/mastercard-and-krungthai-bank-expand-agentic-commerce-with-bank-account-payments/
    note: 2026-12-29 讀取，核對 PromptPay 是泰國的跨行即時支付系統，這筆交易屬概念驗證。
  - name: "Meta〈Meet Muse: Your Personal AI Agent, Now in the EU〉（2026-12-07）"
    url: https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/
    note: 2026-12-29 讀取，核對開放歐盟 18 歲以上的人使用，買東西前會先詢問。
  - name: Meta 德國公告：Muse 怎麼付款（2026-12-07，德文）
    url: https://about.fb.com/de/news/2026/12/muse-startet-in-deutschland-der-persoenliche-ki-agent-den-du-steuerst/
    note: 2026-12-29 讀取，核對確認金額後可用 Stripe 的 Link 付款，不露出真正的卡號；德國也能用 PayPal。
  - name: OpenAI 說明中心〈Making purchases with ChatGPT Wallet〉
    url: https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet
    note: 2026-12-29 讀取，核對適用對象已含 Plus 用戶，頁首標示暫時無法使用。
  - name: OpenAI 客服在官方論壇的回覆（2026-12-24）
    url: https://community.openai.com/t/chatgpt-wallet-european-availability-and-disappearance-of-coming-soon/1444289
    note: 2026-12-29 讀取，核對暫停的原因是正在處理第三方服務商的問題。
  - name: Google 加拿大：代理購物體驗公告（2026-11-04）
    url: https://blog.google/intl/en-ca/products/explore-get-answers/a-new-way-to-shop-introducing-a-more-intuitive-agentic-shopping-experience-for-consumers-and-retailers-in-canada/
    note: 2026-12-10 讀取，原文寫「明年起」在商家後台提供簡化串接，依公告日期即 2027 年。
  - name: Visa 台灣新聞稿：Agentic Ready 第二階段（2026-11-18）
    url: https://www.visa.com.tw/about-visa/newsroom/press-releases/nr-tw-261118.html
    note: 2026-12-10 讀取，核對聚焦商店受理端、逾 50 家夥伴與台灣三家業者。
---
## 白話說

新聞寫「AI 助理完成台灣第一筆付款」，很容易讀成「現在大家都能用了」。如果你想讓它幫家人訂機場接送，先找公告裡的動詞。「完成第一筆」能告訴你有人成功訂車、付錢。要知道自己能不能叫車，還要找銀行和商家公布的使用條件。

讀這一年多的公告，可以拿三個問題對照。它是公布一套讓程式配合的規則（[協定]({{ '/education/crypto/wiki/protocol/' | relative_url }})），是有人照著付過一筆，還是已開放使用？如果已經開放，哪些人可以用、能買什麼？如果有數字，它數的是參加計畫的公司家數，還是實際付款的筆數？

## 一個例子

假設你想知道助理查一次資料，費用能不能記在公司原本的帳單上。亞馬遜雲端服務在 2026 年 11 月 19 日公布，它的市集開放企業用助理按次買特定服務，價格用美元算，費用列在原來的帳單。公司還可以先訂支出上限、選好允許付款的賣家。

如果你要查的服務沒上架，或公司還沒開通，就用不到這種付法。這兩個條件可以直接拿來核對自己的情況。

## 往深一層

把時間表當成[兩條付款路線]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})來讀。2025 年 4 月，經營刷卡網路的[萬事達卡]({{ '/education/crypto/wiki/who-is-who/' | relative_url }})發表 Agent Pay，讓助理代你刷卡。5 月上線的 x402 讓程式每用一次服務就付一次錢。到了 2026 年 3 月，[機器付款協定 MPP]({{ '/education/crypto/wiki/mpp/' | relative_url }}) 讓商家可以收卡片，也可以收以維持特定價值為目標的數位貨幣（[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})）。MPP 由幫商店收款的 Stripe 和開發同名[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})的 Tempo 共同發表。

| 日期 | 誰 | 公告內容 | 屬於哪一種 |
|---|---|---|---|
| 2025-04-29 | 萬事達卡 | Agent Pay | 發表方案 |
| 2025-05 | x402 | 首版上線 | 規格上線 |
| 2025-09-17 | Google | AP2，用帶[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})、可以核對的憑證記錄使用者的指示 | 發表規格 |
| 2025-09-29 | OpenAI、Stripe | 對話內結帳與代理商務協定 | 美國開放，限單件 |
| 2025-10-14 | Visa | Trusted Agent Protocol，協助商家辨識代理 | 發表規格 |
| 2026-03-18 | Stripe、Tempo | MPP | 發表規格 |
| 2026-03-24 | OpenAI | 改讓商家用自己的結帳流程 | 調整做法 |
| 2026-03-26 | 萬事達卡、星展（台灣） | 機場接送的預訂與付款 | 完成一筆 |
| 2026-04-28 | Google | AP2 捐給制定開放標準的 FIDO 聯盟 | 治理換手 |
| 2026-07-14 | Linux 基金會 | x402 基金會正式運作 | 治理換手 |
| 2026-11-13 | OpenAI | ChatGPT Wallet，逐筆核准 | 先開放美國 Pro 訂戶，後來加上 Plus；12 月 29 日查核時暫停 |
| 2026-11-17 | Google | Gemini 用 AP2 替使用者購買 | 產品上線 |
| 2026-11-19 | 亞馬遜雲端服務 | 市集支援 x402 按次付費 | 開放特定服務 |
| 2026-11-29 | 亞馬遜雲端服務 | 商家的購物助理能在對話裡收款，買家核准後才扣款 | 開放商家串接；服務設在美國三處、歐洲兩處機房 |
| 2026-12-01 | 萬事達卡、泰國 Krungthai 銀行 | 代理購物後，用泰國的即時轉帳系統 PromptPay 從銀行帳戶付款 | 概念驗證（試做階段） |
| 2026-12-07 | Meta（臉書母公司） | 個人助理 Muse 推到歐盟；在德國，確認金額後可用 Stripe 的數位錢包 Link 付款 | 開放歐盟 18 歲以上的人 |

公開的下一步有兩則。Google 在 2026 年 11 月 4 日的加拿大公告寫，隔年起讓商家從既有的商家後台直接開通結帳。Visa 在 11 月 18 日宣布，亞太區計畫第二階段轉向商店收款這一端，與替商店處理刷卡的[收單機構]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }})、支付服務商合作。

## 容易誤會的地方

- 發表了，不代表會照原樣走下去。OpenAI 在 2025 年 9 月推出對話內結帳（在聊天裡直接付款），2026 年 3 月說明初版彈性不足，改讓商家用自己的結帳流程，同年 11 月再以逐筆核准的 Wallet 回來。到 12 月 29 日查核時，說明頁又標示暫時無法使用，官方客服在論壇說，正在處理第三方服務商的問題。
- 家數和交易量是兩回事。Visa 在 2026 年 11 月 17 日公布的「逾 140 個參與者、175 家以上發卡機構、45 個市場」都是參與規模；真實的使用量要另外看[交易量怎麼讀]({{ '/education/crypto/wiki/agent-payment-volume/' | relative_url }})。
- 規則交給中立組織，意思是維護的人換了，不等於商家都已經接上。

## 自己查證

1. 打開萬事達卡台灣的新聞稿，找「第一筆」三個字，看它描述的是一趟交易，還是一項已經開放的服務。
2. （進階）把 OpenAI 2025 年 9 月 29 日與 2026 年 3 月 24 日兩篇公告對著讀，看同一項功能半年內怎麼改口。
3. （進階）打開 Visa 2026 年 11 月 17 日的新聞稿，找 140、175、45，確認它們的單位。

## 在台灣

2026 年 3 月 26 日，萬事達卡與星展銀行（台灣）宣布，在 Agent Pay 的框架下完成台灣第一筆經身分驗證的代理式交易：代理協助消費者完成一趟機場接送的預訂與支付。Visa 同年 11 月 18 日的台灣新聞稿則點名喬睿科技、應援科技與 SHOPLINE 參與第二階段。兩則都還不是「你的卡現在就能用」，適用條件要等銀行與商家公布。
