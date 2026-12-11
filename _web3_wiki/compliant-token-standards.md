---
layout: wiki-entry
wiki: web3
wiki_id: compliant-token-standards
title: 合規型代幣標準：ERC-3643、ERC-1404、ERC-7943 與 CMTAT
summary: 一般代幣誰都能收、誰都能轉；股票、債券這類資產記到區塊鏈上，要在轉帳前先檢查收款人合不合格。ERC-3643、ERC-1404、ERC-7943、CMTAT 是幾套把這道檢查寫進規則的做法。
description: 從「ERC-20 代幣誰都能轉」講起，看 ERC-3643（T-REX）、ERC-1404、ERC-7943 與 CMTAT 各自多做了什麼：查身分、擋轉帳、說明被擋的原因、凍結與強制移轉。純教學，不比較優劣。
aliases: [合規型代幣, 合規代幣, 證券型代幣標準, 受限代幣, permissioned token, security token, ERC-3643, ERC3643, T-REX, ERC-1404, ERC1404, ERC-7943, ERC7943, uRWA, CMTAT, CMTA, 轉讓限制]
plain_title: 股票、債券記到區塊鏈上之後，怎麼確保只有合格的人能持有和轉手？
needs: 知道代幣是帳本上的數位單位就能讀
prereq: [token, rwa, eip-erc]
takeaways:
  - 一般代幣只檢查餘額，不檢查是誰
  - 合規標準在轉帳前先問准不准
  - 各標準管得多寡不同，沒有一套通吃
category: rwa
order: 1
verified: 2026-12-11
permalink: /education/crypto/wiki/compliant-token-standards/
nav_active: education
related: [rwa, token, eip-erc, smart-contract, ledger-guarantees]
deep:
  - title: 專欄：合規型代幣標準，ERC-3643 與 ERC-1404 的設計哲學
    url: /technical/rwa-compliant-token-standards/
    note: 看兩種標準把「准不准」的判斷放在哪裡，以及 CMTAT 的規則引擎怎麼接。
sources:
  - name: "EIP-20：Token Standard"
    url: https://eips.ethereum.org/EIPS/eip-20
    note: 2026-12-11 讀取。核對 transfer 的規定：轉出指定數量並發出 Transfer 事件，呼叫者餘額不足時應該失敗；全文沒有檢查收款人身分的要求。
  - name: "ERC-3643：T-REX - Token for Regulated EXchanges"
    url: https://eips.ethereum.org/EIPS/eip-3643
    note: 2026-12-11 讀取（同日另讀 GitHub ethereum/ERCs 原始檔 ERCS/erc-3643.md）。核對狀態 Final、建立日 2021-07-09；Motivation 寫證券型代幣因證券法規不能像一般代幣那樣不設限（cannot be permissionless）；規格要求相容 ERC-20、搭配鏈上身分系統、收款人必須列在 Identity Registry 並通過驗證、轉帳前可預先檢查會不會通過、投資人遺失私鑰時可復原、可部分或全部凍結、可暫停、可由 Agent 強制移轉，以及每筆轉帳都要經過合規檢查（Each token transfer under this standard involves a compliance check）。
  - name: ERC-3643 官方文件〈ERC-3643〉
    url: https://docs.erc3643.org/erc-3643
    note: 2026-12-11 讀取。核對「only eligible investors can hold and transfer these tokens」、身分由授權方驗證後記在鏈上（ONCHAINID），以及每筆交易都比對規則、全部符合才執行。
  - name: "GitHub ethereum/EIPs issue #1404：ERC-1404 Simple Restricted Token Standard"
    url: https://github.com/ethereum/EIPs/issues/1404
    note: 2026-12-11 讀取（經 GitHub API 取得全文）。核對提案表格標 Draft、建立日 2018-07-27，issue 已關閉並標 stale；在 ERC-20 上加 detectTransferRestriction 與 messageForTransferRestriction 兩個函式，Motivation 寫發行人需要限制轉帳以符合證券法規與其他契約義務，例子含鎖定期與通過身分審核；判斷邏輯由發行人自訂，轉帳時必須呼叫前者、回傳非 0 就應退回，後者回傳人看得懂的被擋原因。eips.ethereum.org/EIPS/eip-1404 回應 404；erc1404.org 無法連線，未引用。
  - name: "ERC-7943：uRWA - Universal Real World Asset Interface"
    url: https://eips.ethereum.org/EIPS/eip-7943
    note: 2026-12-11 讀取（同日另讀 GitHub ethereum/ERCs 原始檔 ERCS/erc-7943.md，標頭 status Final）。核對狀態 Final、建立日 2025-06-10；Motivation 寫 ERC-20 等既有標準本身缺少處理名單、轉帳限制、凍結的結構，以及刻意保持精簡、不規定內部做法；Abstract 寫讓其他應用用標準化的方式和這類代幣互動；介面的六個函式是 canSend、canReceive、canTransfer、getFrozenTokens、setFrozenTokens、forcedTransfer（三種介面同名），requires 欄是 ERC-165，必須疊在 ERC-20、ERC-721、ERC-1155 或 ERC-6909 之上。
  - name: CMTA〈CMTA Token (CMTAT)〉
    url: https://cmta.ch/standards/cmta-token-cmtat
    note: 2026-12-11 讀取。核對 CMTAT 是為金融工具代幣化設計的開放智能合約標準、適用股權、債務等金融工具；core features 列「Basic mint, burn, and transfer operations」與「Pause of the contract and freeze of specific accounts」，「Conditional transfers, via a rule engine」列在 Solidity 實作支援的項目下，不在核心功能；不綁定特定區塊鏈、以太坊參考實作以 Mozilla Public License 2.0 開源。同日讀 cmta.ch 首頁，核對 CMTA 是依瑞士法律成立、登記於日內瓦的獨立協會。
---
## 白話說

演唱會門票如果實名制，入場前要對身分證。換票也一樣：轉給朋友之前，要確認朋友也通過了實名登記。

網路上很多數位憑證用一套叫 ERC-20 的共同規格做成，這種規格的編號由來見 [EIP 與 ERC]({{ '/education/crypto/wiki/eip-erc/' | relative_url }})。照 ERC-20 的規格，轉出[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})時，轉出的人餘額不夠就應該失敗；規格沒有規定要看收款人是誰。拿來做遊戲點數沒問題。

股票、債券不同。證券相關法規和發行時的約定，可能限制誰能買，或規定一段鎖定期內不能賣。把這類[現實世界資產]({{ '/education/crypto/wiki/rwa/' | relative_url }})記到區塊鏈（很多台電腦一起保管的帳本）上，就需要在轉帳那一刻先問：「這筆准不准？」把這道檢查寫進規則的規格，這裡統稱合規型代幣標準。

## 一個例子

假設一家公司把股份做成代幣，小安手上有一些，想轉給表哥。

- 用一般 ERC-20 做的版本：小安按下轉帳，只要餘額夠，表哥馬上收到。表哥有沒有通過身分確認，規則不管。
- 用合規型標準做的版本：轉帳前，管理這種代幣的程式先查表哥在不在合格名單上。不在，這筆轉帳就失敗。有的標準還規定程式要能回報被擋的原因，例如「收款人尚未完成身分確認」。

這種自動照規則辦事的程式叫[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})。合規型標準規定的，就是這份程式要有哪些檢查和按鈕。

## 往深一層

- **ERC-3643（T-REX，Token for Regulated EXchanges）**：狀態是 Final（定案）。它和 ERC-20 相容，但必須搭配鏈上身分系統，也就是把審核過的身分記在區塊鏈上。每筆轉帳都要經過合規檢查，收款人得先列在這種代幣的身分名冊（Identity Registry）上並通過驗證。它也要求能預先試算一筆轉帳會不會通過、投資人拿不回[私鑰]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})（只有本人知道的一串秘密資料，動用帳戶時要用）時能把代幣復原、能部分或全部凍結、能暫停，以及由指定的管理角色強制移轉。
- **ERC-1404（Simple Restricted Token Standard）**：2018 年在以太坊提案區提出，提案標示 Draft（草案），討論串已關閉。它只在 ERC-20 上加兩個函式（程式裡可以被呼叫的功能）：一個回傳限制代碼，代碼不是 0 就應該擋下轉帳；另一個把代碼翻成人看得懂的原因。誰能轉的判斷邏輯，完全留給發行人自己寫。
- **ERC-7943（uRWA）**：狀態是 Final，2025 年建立。它想給各種現實世界資產代幣一組共同的問法：這個帳戶能不能送、能不能收、這一筆能不能轉、凍結了多少，再加上設定凍結數量和強制移轉兩個動作。它刻意不規定內部怎麼判斷，好讓其他程式用同一套方式查詢。
- **CMTAT**：由瑞士日內瓦的資本市場與技術協會（CMTA）發布的開放標準，給股票、債券這類金融工具使用。官方頁列的核心功能是代幣的發行、註銷與轉帳，以及暫停整份智能合約、凍結特定帳戶；以太坊版本的參考程式另外支援有條件的轉帳，也就是符合設定條件才放行，官方頁寫這是透過規則引擎（rule engine）做到的。它不綁定特定區塊鏈，以太坊版本的參考程式碼開源。

## 容易誤會的地方

- 「合規」指的是規則寫進程式、會被自動執行。誰算合格、誰負責審核身分，仍然由發行人和法律決定，標準本身不會替你判斷。
- 這幾套標準管的範圍差很多。有的只規定怎麼問、怎麼回報原因，有的連身分系統和凍結都規定好了。看到「符合某某標準」，還要問它實際檢查了哪些事。
- 能凍結、能強制移轉，代表有人握有這些權限。讀這類代幣的說明時，要找出權限在誰手上。

## 自己查證

- 動手想：照 ERC-20 的規格，轉帳時程式會檢查哪一件事？收款人是誰，有被檢查嗎？
- 打開 eips.ethereum.org 的 ERC-3643 與 ERC-7943 頁面，看頁首的 Status 欄位寫什麼。
- （進階）讀 ERC-3643 的 Specification，數一數它列了幾條 MUST。
- （進階）讀 GitHub 上 ERC-1404 的提案原文，找「must be evaluated inside a token's transfer」那一句。
