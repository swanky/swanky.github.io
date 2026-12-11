---
layout: wiki-entry
wiki: web3
wiki_id: ai-agent
title: AI 代理是什麼？會查、會比，付錢那一步卻要停下來
summary: 你給目標，AI 代理可以自己查庫存、比運費。查到的資料不夠要問你，準備花錢時也要看你答應了什麼。
description: 從替球隊找齊二十支加油棒的例子，看 AI 代理怎麼自己挑工具、依查到的結果決定下一步，為什麼付款能力放在模型外面的錢包程式，以及哪些事一定要回頭問你。
aliases: [AI agent, 人工智慧代理, AI 助理, Agent]
plain_title: 我叫 AI 幫球隊買東西，它能自己做到哪一步？
starter: true
needs: 有過上網找商品的經驗就能讀
prereq: []
takeaways:
  - 會自己查庫存，再決定下一步
  - 店家說出貨，不等於能準時收到
  - 准它找商品，和准它花錢要分開
category: agent-pay
order: 1
verified: 2026-12-10
permalink: /education/crypto/wiki/ai-agent/
nav_active: education
related: [agent-payment-gap, agent-wallet-limits, agent-payment-routes]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#gap
    note: 作者請 AI 挑禮物，前五步都由 AI 完成，付款那一步還是自己來。
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#buyer
    note: 為什麼模型不拿私鑰，以及簽名前程式要逐項核對什麼。
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#myths
    note: 三個常見誤會，包括「助理看到 402 就會自己付錢」。
illus:
  src: /assets/img/web3-wiki/ai-agent.webp
  alt: "AI 生成插畫：發光的貨架走道裡，一台圓滾滾的小助理機器人提著購物籃自己跑腿，實習生史旺姬把一張清單交給它，戴白色笑臉大帽的老師站在一旁看著。"
sources:
  - name: Anthropic〈Building effective agents〉
    url: https://www.anthropic.com/engineering/building-effective-agents
    note: 2026-12-10 讀取。核對工作流程與代理的區分、每一步依實際結果判斷進度、在檢查點停下來等人回覆，以及設定停止條件。
  - name: x402 官方文件〈MCP Server with x402〉
    url: https://docs.x402.org/guides/mcp-server-with-x402
    note: 2026-12-10 讀取。核對「支出控制不要只靠模型提示詞，檢查要寫在付款程式旁的程式碼裡」。
---
## 白話說

你問「週五前要買到二十支加油棒，去哪裡找？」聊天機器人會回你一段建議，AI 代理會真的去各家店查庫存。兩者差在代理手上有工具，而且下一步要做什麼由它自己決定。這裡說的「工具」，就是能替它做一件具體工作的程式，例如到商店查庫存。

你交代目標，人工智慧（AI）自己選工具、看結果，再決定下一步，把一件要好幾步的事辦完。本站把這樣辦事的程式叫作「AI 代理」（AI Agent，agent 是代理人的意思），業界對這個詞還沒有統一的官方定義。它查一個地方，看了結果，可以換一家店、改用別的條件找，或回頭問你。

查資料和比價都不必動到你的錢，所以它做得很順。要替你付款，還得備齊三樣東西：[店家開的價、你給的同意，以及付款紀錄]({{ '/education/crypto/wiki/agent-payment-gap/' | relative_url }})。少一樣，它就該停下來。

## 一個例子

假設球隊要買二十支同色的加油棒。第一家寫著「有現貨」，選了顏色才發現只剩十二支。助理接著看別家，把能一次買齊的店和運費列給你。

如果每家都只寫「週五出貨」，你還不知道週五的比賽用不用得到。助理該把這件事告訴你，由你決定要不要改找球場附近能自取的店。

## 往深一層

查完一家店後，下一步由誰決定？開發 AI 的公司 Anthropic 在〈Building effective agents〉裡區分了兩種做法。工作流程（workflow）由事先寫好的程式路徑安排模型和工具。代理（agent）由模型自己決定流程和工具的用法。文中提到三個設計重點：代理每一步都要拿到環境的實際結果（原文叫 ground truth，例如工具回傳的內容）來判斷進度；遇到檢查點或卡關時停下來等人回覆；另外設停止條件，例如最多跑幾輪。

付款能力放在模型外面。模型負責讀報價、提出「我想買這個」，確認付款的是另一支管理數位款項的程式，叫作[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})。它會留下可核對的[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})，表示同意這筆付款。x402（一套讓程式按次付款的規則）的整合指南寫明，支出限制不能只靠你在對話中給助理的指示（提示詞），檢查要寫在付款程式旁邊的程式碼裡。助理可能把網頁上的惡意文字當成指示，忽略你交代的「每筆不超過一美元」。如果付款程式也檢查金額，超過上限就不簽，細節見[錢包的消費額度]({{ '/education/crypto/wiki/agent-wallet-limits/' | relative_url }})。

## 容易誤會的地方

- 「幫我找齊」只交代了目標。你仍然可以規定它只能查、不能買，二十支加油棒的貨款等你點頭。
- 代理讀到網站回覆「需要付款」，不會自己掏錢。它得先接上付款工具（能實際付錢的程式），手上有錢包，還要有你的授權，三件事缺一樣都付不出去。
- 代理會自己決定步驟，不代表每一步都對。所以才需要檢查點（停下來問你的關卡），以及[分清楚用誰的錢付]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})。

## 自己查證

1. 動手試：請手邊的 AI 助理查一件要看兩個以上網站的事，觀察它有沒有說明查了哪些地方、依什麼結果改變做法、在哪一步停下來問你。
2. （進階）打開 Anthropic 那篇文章的「What are agents?」一節，找 workflows 與 agents 的定義；再往下找 ground truth、checkpoints、stopping conditions 三個詞。
3. （進階）打開 x402 文件〈MCP Server with x402〉，搜尋「Avoid relying only on model prompts for spend controls」。
