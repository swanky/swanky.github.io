---
layout: wiki-entry
wiki: web3
wiki_id: smart-contract-security
title: 智能合約寫好就自動執行，寫錯了會怎樣？
summary: 智能合約上鏈後通常改不了，錢直接放在程式裡，任何人都能呼叫它；一個錯誤可能讓錢被轉走。請外人檢查程式（稽核）、用數學證明程式符合規格（形式驗證）、懸賞找漏洞（漏洞獎金）能減少錯誤，都不能保證沒有錯。
description: 從 2016 年 The DAO 事件，看智能合約為什麼一個錯誤就可能賠掉一池錢，再分清稽核、形式驗證、漏洞獎金各在做什麼、做不到什麼，以及能升級的合約要信任誰。不談攻擊手法。
aliases: [智能合約安全, 智慧合約安全, 合約漏洞, smart contract security, The DAO, DAO 事件, 重入攻擊, reentrancy, 稽核, 審計, audit, 形式驗證, formal verification, 漏洞獎金, bug bounty, 硬分叉, Ethereum Classic]
needs: 知道智能合約是什麼就能讀
prereq: [smart-contract, blockchain]
takeaways:
  - 合約通常改不了，任何人都能呼叫
  - The DAO 的錢，要大部分電腦一起換版本才搬得回來
  - 稽核過不等於沒有漏洞
category: basics
order: 24
verified: 2026-12-31
permalink: /education/crypto/wiki/smart-contract-security/
nav_active: education
related: [defi-how-it-works, stablecoin-types, ledger-guarantees, who-refunds, oracle-failures]
sources:
  - name: "以太坊官方文件〈Smart contract security〉"
    url: https://ethereum.org/en/developers/docs/smart-contracts/security/
    note: 2026-12-11 讀取。核對已部署的合約程式碼通常無法為修補漏洞而更改、部署後任何人都能呼叫公開功能、估計因合約安全缺陷被偷或損失的價值總計輕易超過 10 億美元（原文 Although figures vary, it is estimated that … is easily over $1 billion，未標統計日期，是讀取當天的寫法）、The DAO 事件 360 萬 ETH 被偷、重入攻擊是惡意合約回頭呼叫有漏洞的合約並可用來掏空資金（如 2016 年 The DAO）、稽核是一種獨立的程式碼審查但不會抓到每個錯誤、不要把稽核當萬靈丹、漏洞獎金是給發現漏洞者的金錢獎勵並鼓勵負責任揭露而非利用、預言機被汙染時合約照錯誤輸入執行、單一 Owner 鑰匙外洩時合約可能被攻擊。
  - name: "以太坊官方網站〈Ethereum history〉"
    url: https://ethereum.org/en/history/
    note: 2026-12-11 讀取。核對 2016 年 7 月 20 日 DAO 分叉：一個不安全的 DAO 合約被駭、流出超過 360 萬 ETH；分叉把資金移到只有「提領」一個功能的新合約，每 100 枚 DAO 代幣可領回 1 ETH；這個做法由以太坊社群投票，任何持有 ETH 的人都能投，分叉決定獲得超過 85% 的票；部分礦工認為這不是協定本身的缺陷而拒絕分叉，後來形成 Ethereum Classic。以上各點（360 萬、7 月 20 日、每 100 枚 DAO 換 1 ETH、85%、Ethereum Classic）都在該頁「DAO fork」段落逐字對到。
  - name: "以太坊改進提案〈EIP-779: Hardfork Meta: DAO Fork〉"
    url: https://eips.ethereum.org/EIPS/eip-779
    note: 2026-12-31 讀取。核對這次分叉沒有改協定（原文 the DAO Fork did not change the protocol; all EVM opcodes, transaction format, block structure, and so on remained the same），是把一份名單上的合約帳戶餘額一次搬到一個只能提領的合約（irregular state change）。
  - name: "以太坊官方文件〈Upgrading smart contracts〉"
    url: https://ethereum.org/en/developers/docs/smart-contracts/upgrading/
    note: 2026-12-11 讀取。核對合約設計上不可變、部署後不能更新邏輯；後來出現多種升級模式；可升級等於放棄不可變，使用者必須信任開發者不會任意修改。
  - name: "以太坊官方文件〈Formal verification of smart contracts〉"
    url: https://ethereum.org/en/developers/docs/smart-contracts/formal-verification/
    note: 2026-12-11 讀取。核對形式驗證是依一份形式規格評估系統是否正確；需要大量人工與高度技巧；規格寫得不完整時開發者可能誤以為合約沒有錯；有些性質即使規格寫好也可能無法證明。
  - name: "OpenZeppelin〈Security Audits〉"
    url: https://www.openzeppelin.com/security-audits
    note: 2026-12-11 讀取（稽核公司自述服務）。核對每行程式碼至少由兩位安全研究員檢查、結合靜態分析、人工檢查與自動化工具、提出修正建議並複查已修正的問題、交付最終稽核報告。
---
## 白話說

手機 App 出了錯，公司推一版更新，帳算錯了找客服退。[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})有三點不同，合在一起就讓錯誤變得很貴：

- **上了帳本通常改不了。** 以太坊官方文件寫，合約部署後，程式碼通常不能為了補漏洞而更改。
- **錢直接放在程式裡。** 借貸池、換幣池裡的錢，由合約自己保管、照程式轉出。
- **任何人都能呼叫它。** 文件寫，部署之後，任何人都能使用合約公開的功能。

所以只要程式有一個沒想到的漏洞，任何發現它的人都可能照規則把錢轉走。[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})忠實記下這筆轉帳，記錄本身沒有錯，錯在規則。

## 一個例子

2016 年，[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})上一個叫 The DAO 的合約裡，放著大量以太幣（ETH）。以太坊官方網站的歷史頁寫，這個不安全的合約被駭，流出超過 360 萬枚以太幣。安全文件把它歸為重入攻擊：對方的程式回頭再呼叫有漏洞的合約，用這種方式能把合約裡的錢掏空。

合約自己修不好。以太坊社群為此投票，持有以太幣的人都能投，超過 85% 的票同意換上新版軟體，這種做法叫分叉（fork）。2016 年 7 月 20 日，換了版的電腦在約好的那一個區塊，把名單上那些合約裡的錢一次搬到一個只有「提領」功能的新合約，帳本的其他規則都沒有改。原本的參與者每 100 枚 DAO 代幣可領回 1 枚以太幣。部分礦工（替帳本記帳的電腦主人）認為錯在那份合約，以太坊的規則本身沒有問題，拒絕搬這筆錢，他們繼續使用的那條鏈後來叫 Ethereum Classic。

這次靠大部分電腦一起換版本，才把錢搬回來，而且有人不同意。之後的合約出錯，不能預期會有同樣的處理。

## 往深一層

- **稽核**：請開發團隊以外的人檢查程式碼。稽核公司 OpenZeppelin 自述，每行至少兩位研究員檢查，搭配自動化工具，找到問題後複查修正。以太坊安全文件提醒，稽核不會抓到每一個錯誤，不要把它當萬靈丹。
- **形式驗證**：先用嚴格的數學語言寫下「合約應該怎麼表現」（形式規格），再證明程式符合它。以太坊文件寫，它需要大量人工；規格本身寫漏了，開發者可能誤以為合約沒有錯；有些性質即使規格寫好也證明不出來。
- **漏洞獎金**：發現漏洞的人回報給開發團隊，可以領錢。文件寫，這是讓人選擇揭露漏洞、不去利用它的誘因。
- **管理者鑰匙**：有些合約保留升級或管理功能。文件寫，可升級代表使用者得信任開發者不會任意修改；管理者的鑰匙外洩，攻擊者就能動這份合約。
- **損失有多大**：以太坊安全文件估計，因合約安全缺陷被偷或損失的價值，總計輕易超過 10 億美元，並註明各方數字不一。這是 2026-12-11 讀取時文件的寫法，文件沒有標統計到哪一天。
- **外部價格**：合約靠[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})取得價格。預言機送進錯的資料，合約會照錯的資料執行。

## 容易誤會的地方

- 「已經稽核過」說的是有人檢查過，沒有保證找到所有錯誤。
- 「可以升級」能補漏洞，也代表有人能改規則。要問的是誰握著那把鑰匙。
- 程式照寫好的執行，不代表照寫的人心裡想的執行。漏洞就是兩者之間的落差。
- 錢被轉走之後，帳本上的轉帳撤不回，見[公開帳本能證明什麼]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})與[出錯誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。

## 自己查證

- 動手算：The DAO 分叉後，每 100 枚 DAO 代幣領回 1 枚以太幣。手上有 2500 枚 DAO 代幣的人，可以領回幾枚？
- 打開以太坊官方網站的歷史頁，找「DAO fork」那一段，看日期和投票比例。
- （進階）讀以太坊〈Smart contract security〉，找「silver bullet」那一句。
- （進階）讀以太坊〈Formal verification of smart contracts〉的缺點段落，找它說規格寫錯會怎樣。
