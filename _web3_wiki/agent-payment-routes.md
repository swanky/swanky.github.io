---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-routes
title: 「用我的卡買」和「用你錢包裡的錢買」差在哪？
summary: 助理可以替你刷卡買商品，也可以用你撥給它的錢付查詢費。出錯時要先認出是哪筆錢，才知道找誰。
description: 沿著一次採買看兩筆錢怎麼走：加油棒貨款由店家向你的卡請款，一美分的庫存查詢費由代理的錢包付穩定幣。並說明兩條路的最低金額、退款方式，以及界線正在變模糊的例子。
aliases: [代理代刷, 穩定幣付款, 代理錢包, 兩條路線]
plain_title: 請助理刷我的卡，和先撥一筆錢給它，有什麼差別？
needs: 知道刷卡買東西會收到帳單就能讀
prereq: [wallet, stablecoin]
takeaways:
  - 貨款可以由店家向你的卡請款
  - 查一次庫存也可能單獨收一次錢
  - 要追一筆款，先看錢從哪裡出去
category: agent-pay
order: 3
verified: 2026-12-10
permalink: /education/crypto/wiki/agent-payment-routes/
nav_active: education
related: [ai-agent, stablecoin-usdc, who-refunds, mpp, x402]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#two-roads
    note: 逐家列出走卡片與走錢包的方案，並排比較七個面向，最後談界線模糊的例外。
figure:
  src: /assets/img/diagrams/web3-wiki/payment-routes.svg
  width: 960
  height: 386
  src_m: /assets/img/diagrams/web3-wiki/payment-routes-m.svg
  width_m: 400
  height_m: 602
  alt: 標題「AI 助理用哪裡的錢付款？」，左右兩欄各列錢從哪來、怎麼付、買錯怎麼辦。代你刷卡：助理用你的卡向商店付款；發卡機構先核准，商店再請款，之後才結算；可依刷卡爭議規則申請處理，符合條件時可退回款項。用助理的錢包付穩定幣：助理用錢包裡的美元穩定幣 USDC；服務商替賣家核對授權，再把交易送上鏈；付款協定沒有退款流程，由賣家訂退款辦法。
  caption: 刷你的卡，或從助理錢包付穩定幣，兩條路的核准方式和出錯後的退款方式都不同。
sources:
  - name: OpenAI：Instant Checkout 與 Agentic Commerce Protocol 發表公告
    url: https://openai.com/index/buy-it-in-chatgpt/
    note: 2026-12-10 讀取。核對商家仍是賣方、用自己原有的金流處理付款與退貨。
  - name: 加拿大金融消費者局〈How card payment transactions work〉
    url: https://www.canada.ca/en/financial-consumer-agency/services/merchants/overview-card-payment.html
    note: 2026-12-10 讀取。核對發卡機構先檢查額度、之後才由處理機構請款結算。
  - name: Stripe 文件〈Machine payments〉
    url: https://docs.stripe.com/payments/machine
    note: 2026-12-10 讀取。核對卡片 0.50 美元與穩定幣 0.01 USDC 的單筆最低金額、Shared Payment Token 的用途與期限限制，以及可用 Refunds API 退款。
  - name: Circle〈USDC Terms〉
    url: https://www.circle.com/legal/usdc-terms
    note: 2026-12-10 讀取（頁面標示 2026-10-15 更新）。核對第 13 節「USDC 交易不可撤回」。
  - name: x402 官方文件〈Facilitator〉
    url: https://docs.x402.org/core-concepts/facilitator
    note: 2026-12-10 讀取。核對代驗代結服務不持有資金、只依簽好的內容執行。
  - name: AWS What's New：AWS Marketplace 支援代理付款
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/
    note: 2026-12-10 讀取（2026-11-19 公告）。核對用 x402、以美元按次計價、費用記入既有帳單、不需加密貨幣錢包。
  - name: Visa 英國〈Chargeback〉消費者說明頁
    url: https://www.visa.co.uk/chargeback.html
    note: 2026-12-10 讀取。核對爭議款由發卡銀行向商家的銀行追回，且並非法定權利。
---
## 白話說

你對助理說「用我的卡買」，它是替你跑腿的人。你說「用你錢包裡的錢買」，付款的人就變成它自己。只差幾個字，錢從哪裡來、誰核准、出錯找誰，三件事都不同。

**代你刷卡**。錢從你的信用卡出去。發卡給你的銀行叫作[發卡機構]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }})，由它先核准這一筆。店家之後才請款，款項依約付到店家那一邊，叫作[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})。買錯了，有既有的刷卡爭議規則可以走，符合條件時款項才可能退回。這條路適合人本來就會買的東西，例如禮物、訂房。

**讓它自己付**。你給助理一個專用的[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})，也就是管理數位款項的程式，再撥一筆預算進去。撥的可以是[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})，一種目標是跟著美元等貨幣價值走的數位貨幣。助理只能在你設的範圍內付款。這條路適合用一次收一次錢的小服務，而且是程式向程式買：查一次庫存、用一次服務，每次只值幾分錢。查一家付一次，不必連商品一起買。

## 一個例子

假設你要買二十支加油棒，只有一家資料商能查各分店今天的庫存，每查一次收一美分。你准助理花這筆錢，錢包便留下可核對的[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})，表示同意付這筆查詢費。資料商核對後收款，雙方可以照 [x402]({{ '/education/crypto/wiki/x402/' | relative_url }}) 這套讓程式按次付款的規則辦。

拿到清單，助理把有貨店家的數量和含運總額交給你。等你核准刷卡，店家才收到加油棒訂單。就算最後決定不買，加油棒的貨款省下來了，那一美分的查詢費已經花掉了。

## 往深一層

- **為什麼需要第二條路**：幫網路商店收款的 [Stripe]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 提供[機器付款協定]({{ '/education/crypto/wiki/mpp/' | relative_url }})。依它的文件，卡片單筆最低 0.50 美元，穩定幣最低 0.01 枚[美元穩定幣 USDC]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})。這是 Stripe 這項服務的條件，不能當成所有刷卡的通則。在這個條件下，一美分的查詢費只能走穩定幣。
- **卡片這條路怎麼限制代理**：開發 ChatGPT 的 OpenAI 與 Stripe 提出的 Agentic Commerce Protocol（讓助理向商家下單的共同規則），讓商家維持賣方身分，付款仍走商家原有的金流。Stripe 的 Shared Payment Token 是一張有範圍的授權，讓代理動用你的付款方式，每張都帶用量與期限的限制。
- **錢包這條路誰經手**：賣方通常請代驗代結服務（Facilitator）核對簽名、把交易送到共同記帳的[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})。官方文件寫它不持有資金。發行 USDC 的 Circle 在條款中寫明 USDC 交易不可撤回，要退款只能由收款方另外轉一筆回來。
- **界線正在變模糊**：誰核准、錢從哪裡扣、出事找誰，其實是三個可以各自搭配的選項。2026 年 11 月 19 日，亞馬遜雲端服務的市集 AWS Marketplace 宣布讓 AI 代理按次付費（賣家端要接 x402 的套件），以美元計價，費用記進企業原有的 AWS 帳單，公告寫明不需要[加密貨幣]({{ '/education/crypto/wiki/cryptocurrency/' | relative_url }})錢包。用的是 x402 [協定]({{ '/education/crypto/wiki/protocol/' | relative_url }})，出錢的方式卻是月結帳單。

## 容易誤會的地方

- 兩筆錢要分開追。卡帳上的貨款先向店家核對，有爭議再找發卡機構；錢包轉出的查詢費，要拿轉帳紀錄找收款方，見[出錯誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。
- 「付穩定幣就不能退」說得太快。這裡用來按次付款的 x402 協定本身沒有退款流程，賣方可以自己訂辦法。Stripe（幫網路商店收款的公司）的文件就寫，經它收的機器付款可以從後台退款。
- 刷卡爭議也有條件。以 Visa 英國的消費者說明頁為例，它寫爭議款機制並非法定權利，第一步是先找商家。

## 自己查證

1. 對照上面的採買，把「查庫存」和「買加油棒」各寫一行。哪一筆出現在卡帳上？如果沒有下單，哪一筆還是付了？
2. （進階）打開 Stripe 文件〈Machine payments〉，找 Microtransactions 一段，親眼看 0.50 USD 與 0.01 USDC 兩個數字。
3. （進階）打開 Circle〈USDC Terms〉第 13 節，搜尋「USDC transactions are not reversible」。
4. （進階）打開 AWS 那則公告，搜尋「no crypto wallet required」。
