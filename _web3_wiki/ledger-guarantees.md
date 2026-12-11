---
layout: wiki-entry
wiki: web3
wiki_id: ledger-guarantees
title: 公開帳本能證明什麼？
summary: 公開帳本能證明哪個地址把多少錢轉給誰，而且事後改不掉；貨到了沒、比賽誰贏、價格準不準，都要另外找證據。
description: 隊友說「我付了」，上鏈一查錢確實進來了；他接著問「那我的貨寄了沒」，同一本帳就答不出來。從團購、球賽與預測市場三個情境，分清公開帳本保證的那一段，以及鏈上查得到與查不到的事。
aliases: [公開帳本, 鏈上紀錄, 鏈外事實, 區塊鏈保證什麼]
starter: true
needs: 不用任何基礎
prereq: [blockchain]
takeaways:
  - 公開帳本能證明的只有「誰轉了多少給誰」
  - 貨到了沒、比賽誰贏，為什麼帳本答不出來
  - 遇到「鏈上有紀錄」這句話，該再問哪一個問題
category: basics
order: 1
verified: 2026-12-10
permalink: /education/crypto/wiki/ledger-guarantees/
nav_active: education
related: [web2-web3-five-questions, who-refunds, payment-receipt-rights, uma-optimistic-oracle, why-on-chain]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準（區塊鏈保證了什麼）
    url: /technical/taiwan-election-polymarket-scorecard/#chain
    note: 五個階段的圖解，以及「鏈上查得到的，和查不到的」對照表。
  - title: 專欄：預言機的架構與風險
    url: /technical/oracle-architecture-risks/
    note: 區塊鏈看不到外面的世界，外面發生的事要靠什麼機制帶進來。
figure:
  src: /assets/img/diagrams/web3-wiki/ledger-two-worlds.svg
  width: 960
  height: 368
  src_m: /assets/img/diagrams/web3-wiki/ledger-two-worlds-m.svg
  width_m: 400
  height_m: 578
  alt: 標題「刷卡和鏈上轉帳，誰在記帳？」。左欄帳在機構：刷卡時，發卡、收單機構和卡組織彼此交換紀錄，再結算款項；符合爭議處理條件時，發卡機構可將款項退回。右欄帳在鏈上：錢包轉帳由多台電腦各自核對同一本公開帳本，誰轉了多少都查得到；交易送出就撤不回，程式照寫好的規則執行。最下方寫著：貨到了沒？出了事該誰負責？這些還得靠人與制度。
  caption: 刷卡的帳由機構記，鏈上轉帳的帳大家都能核對。貨到了沒、出事誰負責，兩邊都要另外查。
illus:
  src: /assets/img/web3-wiki/ledger-guarantees.webp
  alt: "AI 生成插畫：一本巨大的透明發光帳本懸在大廳中央，周圍許多小光點各自核對；實習生史旺姬拿放大鏡細看帳本，戴白色笑臉大帽的老師指向角落一個沒被照亮的紙箱包裹。"
sources:
  - name: 以太坊官方文件〈Nodes and clients〉
    url: https://ethereum.org/en/developers/docs/nodes-and-clients/
    note: 2026-12-10 讀取，核對每個節點自行依共識規則驗證所有交易與區塊。
  - name: 以太坊官方文件〈Transactions〉
    url: https://ethereum.org/en/developers/docs/transactions/
    note: 2026-12-10 讀取，核對交易編號的產生，以及區塊「最終確定」後要更改得發動耗資極高的攻擊。
  - name: 以太坊官方文件〈Oracles〉
    url: https://ethereum.org/en/developers/docs/oracles/
    note: 2026-12-10 讀取，核對「預言機問題」：怎麼確認送進來的資料來源正確、沒被動過。
  - name: Visa 核心規則與產品服務規則（2026 年 10 月 24 日版）
    url: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
    note: 2026-12-10 下載全文，核對詞彙表的發卡機構、收單機構與 Dispute 定義。
  - name: Polymarket 技術文件〈Order Lifecycle〉（網際網路檔案館 2026-11-28 存檔）
    url: https://web.archive.org/web/20261128000551/https://docs.polymarket.com/concepts/order-lifecycle
    note: 依 2026-11 的存檔內容，2026-12-10 讀取存檔頁，核對「訂單在鏈下建立、由營運者撮合、在鏈上結算」。
  - name: Polymarket 技術文件〈Contracts〉（網際網路檔案館 2026-12-03 存檔）
    url: https://web.archive.org/web/20261203005320/https://docs.polymarket.com/resources/contracts
    note: 依 2026-12 的存檔內容，2026-12-10 讀取存檔頁，核對結案用的預言機合約列在鏈上合約清單。
---
## 白話說

你替球隊團購加油棒，隊友傳來兩個問題：「團購款收到了嗎？我的加油棒寄了沒？」要答第一個問題，你可以查收款紀錄。要答第二個，就得問店家拿寄件紀錄。

假設大家用[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})轉帳。這裡說的公開帳本，就是許多台電腦各存一份、各自核對，任何人都可以查的帳。帳上的收付款對象用一串代碼表示，叫[地址]({{ '/education/crypto/wiki/address/' | relative_url }})。這本帳能證明的事很具體：哪個地址把多少錢轉給哪個地址。紀錄確認後，沒有誰能單方面塗改它。

如果是刷卡，發卡給你、替店家收款、連接雙方的[幾家機構]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }})各有紀錄。符合爭議處理條件時，發卡給你的機構可以把款項退回。公開帳本上的轉帳要是付錯了，得請對方[另外轉一筆回來]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。兩種帳都不會告訴你貨到了沒、比賽誰贏，或當天的價格準不準。

## 一個例子

隊友說「我付了」，還附了一串[交易編號]({{ '/education/crypto/wiki/transaction-id/' | relative_url }})，用來找出這一次轉帳。拿這個編號查公開帳本，你可以核對收款地址是不是球隊指定的、金額對不對、什麼時候轉的。至於誰訂了幾支、貨送到哪裡，要另外對訂單和簽收紀錄。[付款紀錄、收據和使用權]({{ '/education/crypto/wiki/payment-receipt-rights/' | relative_url }})各自回答不同的問題。

球賽發獎品也一樣。假設要按終場比分自動發獎，負責按規則辦事的程式叫[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})。得先有人把比分交給它，程式才知道獎品該發到哪個地址。人人都能查到它採用的比分。如果登錄的人把主客隊寫反了，帳上留下來的也會是寫反的比分。

## 往深一層

- **為什麼改不掉**：在[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})這本帳上，負責查帳的電腦叫節點。每個節點都自己照同一套共識規則驗證所有交易與區塊，不必相信別的節點。交易送出後會得到一個交易編號，所在的區塊經過一段時間升級為「最終確定」（finalized）。官方文件寫，到了這個狀態，要更改得發動一場耗資數十億美元的網路級攻擊。
- **外面的事怎麼進來**：把鏈外資料送進智能合約的機制叫[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})（oracle）。以太坊文件把它的難處稱為「預言機問題」：怎麼確認資料取自正確來源、中途沒被動過。
- **拆開一個「上鏈」的系統**：以國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 為例，文件寫明訂單在鏈下建立、由營運者撮合，成交後才在鏈上[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})。所以聽到「紀錄在區塊鏈上」，要問是哪一段。這類平台在台灣不能拿來對選舉下注，見[法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。

| 想查的事 | 鏈上查得到嗎 |
|---|---|
| 某一筆成交、誰持有幾份 | 可以 |
| 某一刻有哪些掛單 | 不行，沒成交就不上鏈 |
| 市場最後採用哪個答案 | 可以，但不等於現實的答案 |
| 價格準不準、現實中誰贏 | 不行 |

答案由誰認定，見 [UMA 樂觀預言機]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})；放上鏈換到什麼，見[預測市場為什麼放上鏈]({{ '/education/crypto/wiki/why-on-chain/' | relative_url }})。

## 容易誤會的地方

- 「記在鏈上」不等於「是真的」。帳本保證紀錄沒被偷改，不保證寫進去的內容符合現實。把黃金、債券這類[現實世界資產]({{ '/education/crypto/wiki/rwa/' | relative_url }})搬上鏈也一樣：紀錄沒被改，不代表倉庫裡真的有那塊黃金。
- 帳是公開的，人卻未必認得出來。地址不記名，每一筆移轉卻都看得到。
- 程式自動執行，也還是有人的事。程式照規則跑，規則採用哪個答案仍然是人給的。

## 自己查證

1. 打開能查以太坊帳本的網站 Etherscan，點開首頁列出的一筆普通轉帳。你會看到付款地址、收款地址、金額與時間，找不到「買了什麼」這一格。
2. 讀專欄裡「鏈上查得到的，和查不到的」那張表，對照上面四列。
3. （進階）打開以太坊官方文件〈Transactions〉，搜尋 finalized，讀那一段怎麼描述交易「不會再被更改」。
