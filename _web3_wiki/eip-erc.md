---
layout: wiki-entry
wiki: web3
wiki_id: eip-erc
kind: term
title: EIP 與 ERC 編號是什麼
summary: EIP 是以太坊這個記帳網路公開討論的改進提案，ERC 是其中替應用程式約定共同做法的一類，編號用來找到那份文件。
description: 用園遊券餘額說明 EIP 與 ERC 的關係、EIP-20 和 ERC-20 為什麼是同一份文件，並實際對照 ERC-20 的頁首狀態與查餘額的規定。
aliases: [EIP, ERC, 以太坊改進提案, 以太坊改善提案, Ethereum Improvement Proposal, Ethereum Request for Comments, ERC20, ERC-20, EIP-20, 代幣標準]
category: basics
order: 13
verified: 2026-12-11
permalink: /education/crypto/wiki/eip-erc/
nav_active: education
needs: 不用任何基礎
takeaways:
  - EIP 和 ERC 是什麼關係
  - 用編號能找到哪份提案
  - 去哪裡看一份提案是否定稿
analogy:
  title: 學生會的提案索引
  text: 學生會把「延長借球時間」和「統一器材借用單」各編一個案號。看到號碼，就查得到原文和進度。想知道下週能不能晚點還球，還得看提案有沒有通過、球場有沒有採用。以太坊的提案編號也只負責指路。不像的地方是：學生會的提案通過了，全校要照辦；ERC 這類提案定稿了，採不採用仍由寫程式的人決定。
confused:
  - name: EIP-3009 和 ERC-3009
    text: 是同一份文件。它在提案網站的網址寫 eip-3009，頁面標題寫 ERC-3009，因為它屬於 ERC 這一類。EIP-20 和 ERC-20 也是這樣。
    id: eip-3009
  - name: 提案狀態
    text: 編號用來找文件。想知道文件還在討論或已定稿，得另看頁首的狀態。
  - name: 協定
    text: 協定是程式之間的約定，編號讓人找到說明約定的那份文件。
    id: protocol
related: [eip-3009, identity-and-authorization, payment-receipt-rights, yes-no-shares]
sources:
  - name: 以太坊提案網站〈EIP-1：EIP Purpose and Guidelines〉
    url: https://eips.ethereum.org/EIPS/eip-1
    note: 2026-12-11 讀取，核對 EIP 是提供給以太坊社群的設計文件、ERC 是應用層標準與慣例這一類（含代幣標準）、各種提案狀態的定義、編號由編輯大致照順序發放。
  - name: 以太坊提案網站〈ERC-20：Token Standard〉
    url: https://eips.ethereum.org/EIPS/eip-20
    note: 2026-12-11 讀取，核對頁首狀態為 Final、分類為 Standards Track 的 ERC、建立日 2015-11-19、balanceOf 回傳指定地址的餘額、name、symbol、decimals 三項標為選用。
  - name: 以太坊提案網站〈ERC-3009：Transfer With Authorization〉
    url: https://eips.ethereum.org/EIPS/eip-3009
    note: 2026-12-11 讀取，核對網址為 eip-3009、頁面標題為 ERC-3009、分類為 Standards Track 的 ERC、頁首狀態為 Draft。
---
## 白話說

班會紀錄寫「請參考第十二案」，拿案號就能翻出原文。[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})是一個讓許多電腦一起記帳的網路。有人想改進它，可以把做法寫成文件，交給大家公開討論。這種文件叫以太坊改進提案（EIP），每份都有編號。

其中有一類專門替應用程式（例如錢包 App）約定共同做法，叫 ERC。例如，有人在網路上發行可以轉給別人的電子票券（這類東西叫[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})），不同人寫的程式要怎麼查出你手上有幾張？這就是 ERC 會處理的問題。

所以 ERC 是 EIP 的一種。同一份文件，有人叫它 EIP-20，有人叫它 ERC-20。

## 一個例子

假設兩個社團各自發園遊券，都採用第 20 號提案（ERC-20）。想在手機上顯示你剩幾張券，程式就能用同一種問法，分別查兩個社團的餘額。查法相同，兩種券還是分開計算，能在哪個攤位用也由各社團決定。

## 要注意的地方

- 打開 ERC-20 原文，在頁面找 `balanceOf`，會看到它規定程式要能回答「指定帳號的餘額是多少」。
- 再看頁首，`Final` 表示這份文字已定稿。
- 單憑一個編號，看不出某個社團有沒有照做，也看不出這份提案是否已定稿。

## 往深一層

一份提案從草稿到定稿會換好幾次狀態，寫在頁首：Draft（草案）、Review（請大家審閱）、Last Call（定稿前最後一輪）、Final（定稿）。半年沒人更新會被標成 Stagnant（停滯），作者也可以撤回。編號由提案網站的編輯大致照順序發放。

ERC-20 在 2015 年 11 月建立，狀態是 Final。它規定的功能有查總量、查餘額、轉帳、授權別人代轉等幾項；代幣的名稱、代號、小數位數三項則標為「選用」，別的程式不能假設一定查得到。

還在草案階段的提案也可能已經有人採用。[EIP-3009]({{ '/education/crypto/wiki/eip-3009/' | relative_url }}) 條目講的那份提案，頁首到 2026 年 12 月仍是 Draft，條目裡有採用它的例子。
