---
layout: wiki-entry
wiki: web3
wiki_id: ai-agent
title: AI 代理是什麼？會查、會比，付錢那一步卻要停下來
summary: AI 代理是能自己呼叫工具、把多步驟的事辦完的 AI 程式；查資料它很順手，動到錢就得另外備齊工具和你的同意。
description: 從替球隊找齊二十支加油棒的例子，看 AI 代理怎麼自己挑工具、依查到的結果決定下一步，為什麼付款能力放在模型外面的錢包程式，以及哪些事一定要回頭問你。
aliases: [AI agent, 人工智慧代理, AI 助理, Agent]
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

你說「幫我找週五前能送到的二十支加油棒」，聊天機器人會回你一段建議，AI 代理會真的去查庫存。兩者差在代理手上有工具，而且下一步要做什麼由它自己決定。

AI 代理（AI Agent，agent 是代理人的意思）指的是能讀懂指示、自己呼叫工具、把一件多步驟的事辦完的 AI 程式。這是本站整理的說法，業界沒有統一的官方定義。它查一個地方，看了結果，再決定要換一家店、改搜尋條件，還是回頭問你。查資料和比價都不必動到錢，所以它做得很順。到了付款，[報價、授權、紀錄這三樣]({{ '/education/crypto/wiki/agent-payment-gap/' | relative_url }})沒備齊，它就該停下來。

## 一個例子

假設你要替球隊買二十支同色的加油棒。第一家店的頁面寫有現貨，選了顏色才發現只剩十二支。代理接著查其他商店，比對數量和運費，把能一次買齊的選項列給你。假如每家店都只寫「週五出貨」，它應該告訴你到場時間還沒確認，由你決定要不要改找球場附近能自取的店。

## 往深一層

Anthropic 的〈Building effective agents〉把這類系統分成兩種。工作流程（workflow）由事先寫好的程式路徑安排模型和工具。代理（agent）由模型自己決定流程和工具的用法。文中提到三個設計重點：代理每一步都要拿到環境的實際結果（原文叫 ground truth，例如工具回傳的內容）來判斷進度；遇到檢查點或卡關時停下來等人回覆；另外設停止條件，例如最多跑幾輪。

付款能力放在模型外面。模型負責讀報價、提出「我想買這個」，真正簽名的是另一支錢包程式。x402 官方的整合指南寫明，支出控制不要只靠提示詞，檢查要寫在付款程式旁邊的程式碼裡。提示詞裡的「每筆不超過一美元」可能被網頁上一段惡意文字說服，寫死在程式裡的上限不會，細節見[錢包的消費額度]({{ '/education/crypto/wiki/agent-wallet-limits/' | relative_url }})。

## 容易誤會的地方

- 「幫我找齊」只交代了目標。你仍然可以規定它只能查、不能買，二十支加油棒的貨款等你點頭。
- 代理讀到網站回覆「需要付款」，不會自己掏錢。它得先接上付款工具，手上有錢包，還要有你的授權，三件事缺一樣都付不出去。
- 代理會自己決定步驟，不代表每一步都對。所以才需要檢查點，以及[分清楚用誰的錢付]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})。

## 自己查證

- 打開 Anthropic 那篇文章的「What are agents?」一節，找 workflows 與 agents 的定義；再往下找 ground truth、checkpoints、stopping conditions 三個詞。
- 打開 x402 文件〈MCP Server with x402〉，搜尋「Avoid relying only on model prompts for spend controls」。
- 動手試：請手邊的 AI 助理查一件要看兩個以上網站的事，觀察它有沒有說明查了哪些地方、依什麼結果改變做法、在哪一步停下來問你。
