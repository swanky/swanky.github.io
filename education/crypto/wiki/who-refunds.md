---
layout: wiki-entry
wiki: web3
wiki_id: who-refunds
title: 付款出錯，誰能把錢退回來？
summary: 刷卡出錯有發卡機構依規則處理爭議；鏈上轉帳送出就撤不回，要退只能請收款人另外轉一筆回來。
description: 同一張沒到貨的訂單，刷卡的人可以找銀行，付穩定幣的人只能找收款人。對照 Visa 規則書的爭議條件、USDC 條款的不可撤回條文與 x402 規格書，看懂退款靠誰，以及畫面沒回應時為什麼不能再付一次。
aliases: [退款, 爭議款, 重複付款, chargeback]
category: agent-pay
order: 11
verified: 2026-12-10
permalink: /education/crypto/wiki/who-refunds/
nav_active: education
related: [ledger-guarantees, x402, payment-receipt-rights, stablecoin-usdc, agent-wallet-limits]
deep:
  - title: 專欄：AI 代理付款實戰指南（出事誰負責）
    url: /technical/x402-agent-commerce-field-guide/#reality
    note: 看付款出錯時，原本的付款管道會如何影響後續處理。
  - title: 專欄：AI 代理付款實戰指南（它會怎麼壞）
    url: /technical/x402-agent-commerce-field-guide/#risks
    note: 七種出錯情境與對應做法，包含付了錢沒拿到東西、同一筆被扣兩次。
figure:
  src: /assets/img/diagrams/web3-wiki/who-refunds.svg
  width: 792
  height: 264
  src_m: /assets/img/diagrams/web3-wiki/who-refunds-m.svg
  width_m: 400
  height_m: 456
  alt: 標題「付錯了，誰能把錢退回來？」，左右兩欄。刷卡付款由發卡機構處理爭議：你可以向發卡機構提出爭議，符合卡片規則與條款才可退回。鏈上轉帳要收款人另轉一筆：轉帳一旦送出就無法撤回，要退款得由收款人把錢轉回來。
  caption: 刷卡有爭議處理程序，鏈上退款則會留下另一筆轉帳紀錄。
sources:
  - name: Visa 核心規則與產品服務規則（2026 年 10 月 24 日版）
    url: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
    note: 2026-12-10 下載全文，核對詞彙表 Dispute 的定義、第 11 章四類爭議與第 11.11.2 節條件 13.1。
  - name: Circle〈USDC Terms〉（2026 年 10 月 15 日更新）
    url: https://www.circle.com/legal/usdc-terms
    note: 2026-12-10 讀取，核對第 13 節交易不可撤回、發行商無法召回，以及封鎖地址的條文。
  - name: 以太坊官方網站〈Ethereum security and scam prevention〉
    url: https://ethereum.org/en/security/
    note: 2026-12-10 讀取，核對「送出的交易不可逆，除非收款人願意退回」。
  - name: x402 第二版規格書
    url: https://raw.githubusercontent.com/x402-foundation/x402/main/specs/x402-specification-v2.md
    note: 2026-12-10 讀取，全文搜尋 refund、dispute、chargeback 皆為 0 筆。
  - name: x402 官方文件〈Client / Server〉
    url: https://docs.x402.org/core-concepts/client-server
    note: 2026-12-10 讀取，核對送出授權後結果視為未知、不可自動再付，以及對帳方式。
  - name: x402 官方文件〈Payment-Identifier〉
    url: https://docs.x402.org/extensions/payment-identifier
    note: 2026-12-10 讀取，核對重試沿用同一個付款識別碼，伺服器要把識別碼綁定請求內容。
  - name: OpenAI〈Introducing ChatGPT Wallet〉
    url: https://openai.com/index/introducing-chatgpt-wallet/
    note: 2026-12-10 讀取，核對公告寫明保留卡片對合格爭議的既有保障。
---
## 白話說

同一張訂單，貨都沒到。刷卡的人可以打電話給銀行，付穩定幣的人只能回頭找收錢的那個人。付款方式決定了出錯之後，還有沒有第三方能介入。

以 Visa 卡為例，持卡人可以向發卡銀行提出交易爭議。符合卡片規則的條件時，發卡機構會把這筆交易退回給替商家收款的收單機構。鏈上轉帳沒有這個角色：交易送出就撤不回，退款得由收款人另外轉一筆回來。

## 一個例子

假設你替球隊訂了一批加油棒，過了約定日期還沒收到。如果是刷卡，你留好訂單、約定到貨日和店家的往來紀錄，交給銀行釐清。如果是用[美元穩定幣 USDC]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})直接轉給店家，這筆交易會留在[公開帳本]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})上，誰也改不掉。店家同意退，帳上會多一筆轉回來的紀錄；店家不理你，帳本只能證明你付過錢。

## 往深一層

- **刷卡這一邊**：Visa 規則書的詞彙表把爭議（Dispute）定義成「發卡機構退回給收單機構的一筆交易」。第 11 章把爭議分成詐欺、授權、處理錯誤、消費者爭議四類，「沒收到商品或服務」是其中的條件 13.1。
- **穩定幣這一邊**：USDC 發行商 Circle 的條款第 13 節寫，USDC 交易不可撤回，交易一旦發起，Circle 沒有能力撤回或召回。
- **代理付款協定**：[x402]({{ '/education/crypto/wiki/x402/' | relative_url }}) 第二版規格書定義了報價、授權與結算，全文找不到退款或爭議的流程。它的文件另外要求：付款授權送出後，結果要當成「未知」，不可以自動再授權第二筆，因為對方可能已經收到並結算。回應裡若有交易編號，就拿去鏈上對帳；重試要沿用同一個付款識別碼，賣方還得把識別碼和請求內容綁在一起。

協定留下的是「誰授權了什麼」的證據。出錯該誰負責，要回到賣方條款、契約、主管機關與法院。

## 容易誤會的地方

- 提了爭議，錢未必回得來。要符合規則書列的條件，也要看發卡銀行的條款與你手上的證據。
- 穩定幣發行商能凍結，卻不能幫你追回。Circle 的條款保留封鎖特定地址的權利，凍結限制的是之後的移轉，原本那筆不會自動回到你手上。
- 畫面沒回應，款項可能已經到了。這時再簽一次，店家可能收到兩筆。先設好[支出上限]({{ '/education/crypto/wiki/agent-wallet-limits/' | relative_url }})，再搭配「先對帳、不重付」，才擋得住。
- 讓代理代你刷卡，爭議機制還在。OpenAI 的 ChatGPT Wallet 公告寫明，保留卡片對合格爭議的既有保障。

## 自己查證

1. 打開 x402 第二版規格書，用瀏覽器的頁內搜尋分別找 refund、dispute、chargeback。2026 年 12 月 10 日查的結果，三個詞都是 0 筆。
2. 下載 Visa 公開的規則書，在詞彙表找 Dispute，再翻到第 11.11.2 節，看「沒收到商品」要具備哪些條件。
3. 打開 Circle 的 USDC 條款，搜尋 not reversible，讀它前後那一段。
