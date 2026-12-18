---
layout: wiki-entry
wiki: web3
wiki_id: agent-payee
title: 角色換了主人，收款人會跟著換嗎？
summary: 先看轉手的是哪一張憑證。能改代理資料的人換了，舊報價可能還指向原帳戶。付款前，拿這張訂單的約定核對收款人。
description: 用工作室交接分清誰能改代理資料、誰能動用帳戶、這張訂單該付給誰。對照三份規格和一個代收例子，找出付款前缺的證據。
aliases: [代理換主人, 代理收款, Agent NFT, agentWallet, payTo, ERC-8004, ERC-6551, 收款人]
needs: 想像你收到店家變更匯款帳號的通知
prereq: [nft, address]
takeaways:
  - 先查轉手的是角色還是代理登記本身
  - 名冊、合約帳戶和報價各回答不同問題
  - 地址不同時要查有沒有這筆訂單的代收約定
category: agent-pay
order: 15
verified: 2026-12-17
permalink: /education/crypto/wiki/agent-payee/
nav_active: education
related: [identity-and-authorization, x402-quote, eip-3009, agent-wallet-limits]
deep:
  - title: 改一格收款資料，看看能不能付
    url: /education/crypto/learn/agent-payments-and-prediction/#recipient
    note: 把舊報價換掉，再試試工作室正式委託別人代收的情形。
  - title: 當 NFT 擁有 AI 大腦和自己的錢包，買下它的人究竟買到了什麼？
    url: /technical/agent-nfts-identity-wallet-binding/#transfer
    note: 對照兩種轉讓方式，看看哪一種會保留原來的收款地址。
sources:
  - name: ERC-8004 代理身分規格草案
    url: https://eips.ethereum.org/EIPS/eip-8004
    note: 核對代理登記本身轉手時，收款欄位如何清空與重新驗證。
  - name: OpenSea 的 Agent NFTs 說明
    url: https://docs.opensea.io/docs/agent-nfts
    note: 核對透過轉接合約管理代理的角色售出後，哪些欄位留在原處。
  - name: ERC-6551 代幣綁定帳戶規格
    url: https://eips.ethereum.org/EIPS/eip-6551
    note: 核對帳戶如何連回代幣、如何計算帳戶地址。
  - name: x402 定額付款規格
    url: https://raw.githubusercontent.com/x402-foundation/x402/main/specs/schemes/exact/scheme_exact_evm.md
    note: 核對以太坊相容網路的定額付款如何指定收款人。
---
## 白話說

工作室換人經營，連招呼客人的虛擬店員「七號」也一起交接。新店主已經能改七號的介紹。你昨天存下來的匯款單，今天打開，收款帳號會自己變嗎？

先問「七號現在聽誰的」，再問「我手上這張單要付給誰」。前一句查控制權，後一句得看這筆交易的約定。

## 一個例子

假設舊店主把收款[地址]({{ '/education/crypto/wiki/address/' | relative_url }}) A 填在名冊。網站照抄名冊，助理又照著網站填轉帳單。你比了三次，三次都一樣。可是三張紙只有一個消息來源。

拿出簽約時留的電話，向工作室核對訂單編號。若它確認這張單改由 B 直接收款，請它重新開價，再核對新單。若它確實委託 A 代收，還得看委託涵蓋哪幾筆、到哪一天。別用待查的那封改帳號通知提供的電話去查它自己。

## 往深一層

| 你查的是哪個東西 | 轉手時要看什麼 |
|---|---|
| 代理登記本身 | 依 ERC-8004 草案，轉移這張登記憑證會清空收款欄 `agentWallet`。新主人要重新證明能控制新錢包。 |
| 綁了代理的角色 | OpenSea 的 SeaDrop 範例用一個轉接合約，讓持有角色的人能管理代理。角色賣出後，代理的資料網址和錢包設定仍保留，買家要重新檢查。 |
| 綁在角色上的合約帳戶 | ERC-6551 描述一種讓[非同質化代幣]({{ '/education/crypto/wiki/nft/' | relative_url }})持有人控制帳戶的做法。同一帳戶的控制人可換手，地址可以不動。還要看實際合約如何授權。 |

這三欄都沒替商家重開報價。本例用 [x402 定額報價]({{ '/education/crypto/wiki/x402-quote/' | relative_url }})，收款欄叫 `payTo`。真正簽名前還得核對轉帳授權的收款欄 `to`。比對的基準是這筆訂單確認過的收款安排。

## 自己查證

打開下方的外拍練習，先只改名冊。看報價有沒有跟著變。再試著解釋，為什麼有了有效的代收約定，兩個地址不同也可能說得通。
